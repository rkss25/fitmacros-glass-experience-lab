# Camera-only motion module. Keeps the existing React Native glass track,
# Lucide labels and tap targets; UIKit owns only the white selected fill.
Pod::Spec.new do |s|
  s.name           = 'FitmacrosCameraSelector'
  s.version        = '1.0.0'
  s.summary        = 'Native iOS camera mode selection fill'
  s.description    = 'UIKit spring movement for the existing Barcode / Meal Scan white pill.'
  s.license        = { :type => 'Proprietary' }
  s.author         = 'fitmacros'
  s.homepage       = 'https://github.com/rkss25/fitmacros-glass-experience-lab'
  s.source         = { :git => 'https://github.com/rkss25/fitmacros-glass-experience-lab.git' }
  s.platform       = :ios, '16.4'
  s.swift_version  = '5.9'
  s.static_framework = true
  s.dependency 'ExpoModulesCore'
  s.source_files = '**/*.{h,m,mm,swift}'
  s.pod_target_xcconfig = { 'DEFINES_MODULE' => 'YES' }
end
