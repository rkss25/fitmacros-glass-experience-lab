# The project's single native iOS calendar implementation.
# Expo Autolinking resolves this local module from modules/fitmacros-calendar.
Pod::Spec.new do |s|
  s.name           = 'FitmacrosCalendar'
  s.version        = '1.0.0'
  s.summary        = 'Native fitmacros calendar for date selection'
  s.description    = 'Shared SwiftUI day-grid and native month/year pickers for fitmacros iOS.'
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
