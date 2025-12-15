-keep class com.swmansion.reanimated.** { *; }
-dontwarn com.swmansion.reanimated.**

-keep class com.facebook.hermes.** { *; }
-dontwarn com.facebook.hermes.**

-keep class com.facebook.react.** { *; }
-keep class com.facebook.react.bridge.** { *; }
-keepclassmembers class * { @com.facebook.react.uimanager.UIProp <fields>; }

-keep class com.swmansion.gesturehandler.** { *; }
-dontwarn com.swmansion.gesturehandler.**
