Pod::Spec.new do |s|
  s.name           = 'FitmacrosBottomChrome'
  s.version        = '1.0.0'
  s.summary        = 'Native iOS UIKit tab and prominent glass action chrome for fitmacros Lab'
  s.description    = 'App-local public-UIKit implementation with four navigation items and one independent native glass action.'
  s.license        = { :type => 'MIT' }
  s.author         = 'fitmacros'
  s.homepage       = 'https://github.com/rkss25/fitmacros-glass-experience-lab'
  s.platform       = :ios, '16.0'
  s.source         = { :git => 'https://github.com/rkss25/fitmacros-glass-experience-lab.git', :tag => s.version.to_s }
  s.static_framework = true
  s.swift_version  = '5.9'
  s.source_files   = '*.{h,m,mm,swift}'
  s.dependency 'ExpoModulesCore'
end
