---
description: How to generate an Android APK
---

# Generate Android APK

To generate an APK file for your device (not for the Play Store), follow these steps:

1.  **Install EAS CLI** (if not already installed):
    ```bash
    npm install -g eas-cli
    ```

2.  **Login to Expo**:
    ```bash
    eas login
    ```

3.  **Build the APK**:
    Run the following command to start the build process. This will generate an APK that you can install directly on your Android device.
    ```bash
    eas build -p android --profile preview
    ```

4.  **Download**:
    Once the build is complete, EAS will provide a link to download the `.apk` file.
