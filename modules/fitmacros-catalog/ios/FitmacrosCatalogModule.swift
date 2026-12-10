import Foundation
import CryptoKit
import Compression
import ExpoModulesCore

private enum CatalogError: Error {
  case missingAsset, invalidEnvelope, invalidSignature, invalidPayload, notLoaded, invalidRequest
}

public final class FitmacrosCatalogModule: Module {
  private let lock = NSLock()
  private var store: CatalogStore?

  private struct CatalogStore {
    let index: String
    let foods: [String: [String: Any]]
    let profiles: [[String: Any]]
  }

  public func definition() -> ModuleDefinition {
    Name("FitmacrosCatalog")
    AsyncFunction("loadIndex") { () throws -> String in
      self.lock.lock()
      defer { self.lock.unlock() }
      if let store = self.store { return store.index }
      let store = try Self.loadCatalog()
      self.store = store
      return store.index
    }
    Function("readFoods") { (ids: [String]) throws -> String in
      guard ids.count <= 100, Set(ids).count == ids.count else { throw CatalogError.invalidRequest }
      self.lock.lock()
      let store = self.store
      self.lock.unlock()
      guard let store else { throw CatalogError.notLoaded }
      let foods = try ids.compactMap { id -> [String: Any]? in
        guard var food = store.foods[id] else { return nil }
        for key in ["recipe", "dish"] {
          guard var recipe = food[key] as? [String: Any] else { continue }
          guard let lines = recipe["ingredients"] as? [[String: Any]] else { throw CatalogError.invalidPayload }
          recipe["ingredients"] = try lines.map { line -> [String: Any] in
            var result = line
            guard let i = result.removeValue(forKey: "profileIndex") as? Int,
                  store.profiles.indices.contains(i) else { throw CatalogError.invalidPayload }
            result["profile"] = store.profiles[i]
            return result
          }
          food[key] = recipe
        }
        return food
      }
      return try Self.jsonString(foods)
    }
  }

  private static func jsonString(_ value: Any) throws -> String {
    let data = try JSONSerialization.data(withJSONObject: value)
    guard let json = String(data: data, encoding: .utf8) else { throw CatalogError.invalidPayload }
    return json
  }

  private static func loadCatalog() throws -> CatalogStore {
    let locations = [Bundle.main, Bundle(for: FitmacrosCatalogModule.self)]
    let url = locations.compactMap { base -> URL? in
      guard let bundleURL = base.url(forResource: "FitmacrosCatalogResources", withExtension: "bundle"),
            let bundle = Bundle(url: bundleURL) else { return nil }
      return bundle.url(forResource: "catalog", withExtension: "bin")
    }.first
    guard let url else { throw CatalogError.missingAsset }
    let file = try Data(contentsOf: url, options: .mappedIfSafe)
    // 16-byte signed header, 12-byte nonce, ciphertext, 16-byte tag, 64-byte signature.
    guard file.count >= 108, file.count <= 64 * 1024 * 1024,
          file.prefix(8) == Data("FMCAT001".utf8) else { throw CatalogError.invalidEnvelope }
    let signed = Data(file.dropLast(64))
    let signature = Data(file.suffix(64))
    let verifier = try Curve25519.Signing.PublicKey(rawRepresentation: CatalogKeys.signingPublic)
    guard verifier.isValidSignature(signature, for: signed) else { throw CatalogError.invalidSignature }
    func u32(_ offset: Int) -> Int {
      file[offset..<(offset + 4)].reduce(0) { ($0 << 8) | Int($1) }
    }
    let plainBytes = u32(8), encryptedBytes = u32(12)
    guard plainBytes > 0, plainBytes <= 64 * 1024 * 1024,
          encryptedBytes > 0, file.count == 108 + encryptedBytes else { throw CatalogError.invalidEnvelope }
    let nonce = try AES.GCM.Nonce(data: file[16..<28])
    let sealed = try AES.GCM.SealedBox(nonce: nonce,
      ciphertext: file[28..<(28 + encryptedBytes)], tag: file[(28 + encryptedBytes)..<(44 + encryptedBytes)])
    let compressed = try AES.GCM.open(sealed, using: SymmetricKey(data: CatalogKeys.encryption), authenticating: file.prefix(16))
    // Apple Compression's ZLIB algorithm consumes raw DEFLATE, matching Node deflateRawSync.
    var decoded = Data(count: plainBytes + 1)
    let count = decoded.withUnsafeMutableBytes { dest in
      compressed.withUnsafeBytes { src in
        guard let dst = dest.bindMemory(to: UInt8.self).baseAddress,
              let input = src.bindMemory(to: UInt8.self).baseAddress else { return 0 }
        return compression_decode_buffer(dst, plainBytes + 1, input, compressed.count, nil, COMPRESSION_ZLIB)
      }
    }
    guard count == plainBytes else { throw CatalogError.invalidPayload }
    decoded.removeLast()
    guard var payload = try JSONSerialization.jsonObject(with: decoded) as? [String: Any],
          payload["schema"] as? Int == 1,
          let count = payload["count"] as? Int,
          let entries = payload["entries"] as? [[String: Any]],
          let foods = payload.removeValue(forKey: "foods") as? [[String: Any]],
          let profiles = payload.removeValue(forKey: "profiles") as? [[String: Any]],
          entries.count == count, foods.count == count else { throw CatalogError.invalidPayload }
    var byId: [String: [String: Any]] = [:]
    for food in foods {
      guard let id = food["id"] as? String, byId[id] == nil else { throw CatalogError.invalidPayload }
      byId[id] = food
    }
    guard entries.allSatisfy({ entry in
      guard let id = entry["id"] as? String else { return false }
      return byId[id] != nil
    }) else { throw CatalogError.invalidPayload }
    // Send only eligibility metadata, never the full nutrition payload. The
    // shared JS search policy owns the eligibility decision and the dish
    // domain revalidates the complete profile when the user chooses it.
    payload["ingredientMetadata"] = entries.compactMap { entry -> [Any]? in
      guard let id = entry["id"] as? String, let food = byId[id] else { return nil }
      let ref = food["ingredientReference"] as? [String: Any] ?? [:]
      let nutrients = food["per100"] as? [String: Any] ?? [:]
      let coreKnown = ["calories", "protein", "carbohydrates", "total_fat"].allSatisfy { key in
        guard let number = nutrients[key] as? NSNumber else { return false }
        return number.doubleValue.isFinite && number.doubleValue >= 0
      }
      var meta: [String: Any] = [
        "kind": entry["kind"] ?? "food", "ingredientId": ref["ingredientId"] ?? id,
        "source": food["source"] ?? "", "url": food["sourceUrl"] ?? "",
        "amount": food["defaultLogAmount"] ?? 100, "unit": food["measureUnit"] ?? "g",
        "coreKnown": coreKnown
      ]
      if let basis = ref["basis"] ?? food["preparation"] { meta["basis"] = basis }
      if let density = food["gramsPerMl"] { meta["density"] = density }
      return [id, meta]
    }
    // No plaintext file, no full nutrient dump across the JS bridge. Index metadata
    // and requested details remain observable at runtime; the embedded key is recoverable.
    return CatalogStore(index: try jsonString(payload), foods: byId, profiles: profiles)
  }
}
