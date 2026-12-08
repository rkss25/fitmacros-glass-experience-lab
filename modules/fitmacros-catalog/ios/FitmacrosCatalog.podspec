Pod::Spec.new do |s|
  s.name = 'FitmacrosCatalog'
  s.version = '1.0.0'
  s.summary = 'Protected offline fitmacros catalog loader'
  s.license = { :type => 'Proprietary' }
  s.author = 'fitmacros'
  s.homepage = 'https://github.com/rkss25/fitmacros-glass-experience-lab'
  s.source = { :git => 'https://github.com/rkss25/fitmacros-glass-experience-lab.git' }
  s.platform = :ios, '16.4'
  s.swift_version = '5.9'
  s.static_framework = true
  s.dependency 'ExpoModulesCore'
  s.frameworks = 'CryptoKit'
  # Compression is an SDK library, not a .framework bundle.
  s.libraries = 'compression'
  s.source_files = '**/*.swift'
  s.resource_bundles = { 'FitmacrosCatalogResources' => ['Resources/catalog.bin'] }
  s.pod_target_xcconfig = { 'DEFINES_MODULE' => 'YES' }
end
