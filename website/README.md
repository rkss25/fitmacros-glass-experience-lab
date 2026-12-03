# FitMacros Lab website

A standalone, browser-native product preview. It does not import or run the Expo application, enable Expo Web, change the iOS dependency graph, or add a deployment workflow. Diary data is illustrative. Nothing is sent to a server or written to browser storage.

Run from the repository root:

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory website
node --test website/test/demo.test.mjs
```

Open the local server on port 4173. The Diary and Insights switch between an in-memory sample log and its totals. Add a sample portion to update the totals, or reset the demo. This is the first landing-page slice, not authentication, billing, a complete web app, or a published site.
