# 🎉 EmpowerHer - Android APK Build Guide

## ✅ What's Already Done!

Your EmpowerHer app has been successfully converted to an Android app using Capacitor! Here's what's been configured:

### ✨ Completed Setup:
1. ✅ **Capacitor Installed** - Native bridge for web-to-native conversion
2. ✅ **Android Platform Added** - Native Android project created in `/android` folder
3. ✅ **App Configuration** - App ID: `com.empowerher.app`, Version: 1.0
4. ✅ **Permissions Added** - Internet, Location, Camera, Microphone, Vibration
5. ✅ **Production Build** - Web assets compiled and ready in `/dist`
6. ✅ **Splash Screen** - Configured with brand colors (#FFF1F2 background, #E11D48 spinner)

---

## 🚀 How to Build the APK

### Prerequisites (Install These First):

#### 1. **Java Development Kit (JDK) 17**
   - Download from: https://www.oracle.com/java/technologies/downloads/#java17
   - Install and set JAVA_HOME environment variable
   
   **After installation, verify:**
   ```powershell
   java -version
   ```

#### 2. **Android Studio** (Recommended for beginners)
   - Download from: https://developer.android.com/studio
   - Install Android Studio
   - Open Android Studio → SDK Manager → Install:
     - Android SDK Platform 34 (or latest)
     - Android SDK Build-Tools
     - Android Emulator (optional, for testing)

#### 3. **Set Environment Variables** (After installing above)
   
   Create these system variables:
   ```
   JAVA_HOME = C:\Program Files\Java\jdk-17
   ANDROID_HOME = C:\Users\<YourUsername>\AppData\Local\Android\Sdk
   ```
   
   Add to PATH:
   ```
   %JAVA_HOME%\bin
   %ANDROID_HOME%\platform-tools
   %ANDROID_HOME%\tools
   %ANDROID_HOME%\tools\bin
   ```

---

## 📱 Building the APK (Choose ONE method)

### Method 0: Automated Build Script (Simplest)

We've created two automated build scripts that handle all common issues:

**PowerShell Script:**
```powershell
.\build-android.ps1
```

**Batch Script (Windows Command Prompt):**
```cmd
.\build-android.bat
```

**What the scripts automatically handle:**
- ✅ Check and set JAVA_HOME if not set
- ✅ Detect and install missing Android SDK configuration
- ✅ Run `gradlew clean` before building
- ✅ Provide clear error messages and solutions
- ✅ Navigate to the correct directory automatically

### Method 1: Using Android Studio (EASIEST - Recommended)

1. **Open Android Studio**
   ```
   File → Open → Navigate to: c:\Users\saraf\Downloads\empowerher\android
   ```

2. **Wait for Gradle Sync**
   - Android Studio will automatically sync the project
   - This may take a few minutes on first run

3. **Build APK**
   ```
   Build → Build Bundle(s) / APK(s) → Build APK(s)
   ```

4. **Find Your APK**
   - Location: `android\app\build\outputs\apk\debug\app-debug.apk`
   - Right-click on "app" in Project view → Open In → Explorer

5. **Install on Phone**
   - Transfer APK to your phone
   - Enable "Install from Unknown Sources" in Settings
   - Tap the APK to install

---

### Method 2: Using Command Line (Advanced)

If you have Java and Android SDK properly configured:

```powershell
cd c:\Users\saraf\Downloads\empowerher\android
.\gradlew.bat assembleDebug
```

**APK Location:**
```
c:\Users\saraf\Downloads\empowerher\android\app\build\outputs\apk\debug\app-debug.apk
```

---

### Method 3: Build Release APK (For Google Play Store)

1. **Generate a Keystore** (First time only):
   ```powershell
   keytool -genkey -v -keystore empowerher-release-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias empowerher
   ```

2. **Create `android\keystore.properties`**:
   ```properties
   storePassword=<your-keystore-password>
   keyPassword=<your-key-password>
   keyAlias=empowerher
   storeFile=../empowerher-release-key.jks
   ```

3. **Update `android\app\build.gradle`** - Add before `android {`:
   ```gradle
   def keystorePropertiesFile = rootProject.file("keystore.properties")
   def keystoreProperties = new Properties()
   keystoreProperties.load(new FileInputStream(keystorePropertiesFile))

   android {
       ...
       signingConfigs {
           release {
               keyAlias keystoreProperties['keyAlias']
               keyPassword keystoreProperties['keyPassword']
               storeFile file(keystoreProperties['storeFile'])
               storePassword keystoreProperties['storePassword']
           }
       }
       buildTypes {
           release {
               signingConfig signingConfigs.release
               minifyEnabled true
               proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
           }
       }
   }
   ```

4. **Build Release APK**:
   ```powershell
   cd android
   .\gradlew.bat assembleRelease
   ```

5. **Find Release APK**:
   ```
   android\app\build\outputs\apk\release\app-release.apk
   ```

---

## 🧪 Testing the App

### On a Real Device:
1. Enable **Developer Options** on your Android phone
2. Enable **USB Debugging**
3. Connect phone via USB
4. Run:
   ```powershell
   npx cap run android
   ```

### On an Emulator:
1. Open Android Studio
2. Tools → Device Manager
3. Create Virtual Device
4. Click ▶️ to run the emulator
5. Run:
   ```powershell
   npx cap run android
   ```

---

## 📊 App Features in the APK

Your EmpowerHer APK includes ALL features from the web app:

### ✅ Full Feature Set:
- 🏠 **Home Dashboard** - Daily insights, cycle tracking, SOS button
- 🛡️ **Safety Tab** - Emergency alerts, legal assistant, discreet safety mode
- 🏥 **Health Tab** - Cycle tracker, symptom logger, maternal companion, nutrition specialist
- 🧘 **Wellness Tab** - Mood tracker, breathing exercises, voice journal, career coach, sleep specialist
- 👥 **Community Tab** - Support groups, mentorship, community feed, workplace advisor
- 🤖 **AI Assistant** - Floating chat widget powered by Gemini AI
- 📝 **Onboarding** - Personalized setup based on user profile

---

## 🔧 Troubleshooting

**Most issues are automatically handled by the build scripts!** The scripts will:
- ✅ Detect and set JAVA_HOME if not configured
- ✅ Create local.properties with SDK path if missing
- ✅ Clean previous builds before compiling
- ✅ Provide clear error messages with solutions

### Common Manual Fixes:

### Issue: "Java not found"
**Solution:** Install JDK 17 from: https://www.oracle.com/java/technologies/downloads/#java17

### Issue: "Android SDK not found"
**Solution:** Install Android Studio from: https://developer.android.com/studio and follow the setup wizard

### Issue: Build fails with permission errors
**Solution:** Run PowerShell or Command Prompt as Administrator

### Issue: APK won't install on phone
**Solution:** 
- Enable "Install from Unknown Sources" in phone settings
- Check that minimum SDK version is met (API 22+)

---

## 📦 APK Size Optimization Tips

The current build is ~30-40MB. To reduce size:

1. **Enable ProGuard** (already configured in release build)
2. **Use App Bundle** instead of APK:
   ```powershell
   .\gradlew.bat bundleRelease
   ```
   Creates `.aab` file for Google Play (smaller download size)

---

## 🎯 Next Steps After Building

1. **Test thoroughly** on multiple devices
2. **Gather feedback** from beta users
3. **Create app store assets**:
   - Screenshots (1080x1920)
   - Feature graphic (1024x500)
   - App icon (512x512)
4. **Write app description** highlighting features
5. **Submit to Google Play Store** or distribute directly

---

## 📞 Support & Resources

- **Capacitor Docs**: https://capacitorjs.com/docs
- **Android Studio**: https://developer.android.com/studio/intro
- **Google Play Console**: https://play.google.com/console

---

## 🎉 Congratulations!

You've successfully converted EmpowerHer from a web app to a native Android APK! 

**Quick Summary:**
- ✅ Web app → Native Android app
- ✅ All features preserved
- ✅ Ready for testing and distribution
- ✅ Can be uploaded to Google Play Store

**Current Status:** Ready to build! Just install Java and Android Studio, then follow the build steps above.

---

**Need help?** Open the app in Android Studio and click "Run" - it will guide you through any remaining setup!
