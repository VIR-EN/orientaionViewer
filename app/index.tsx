import { View, Text } from "react-native";
import * as ScreenOrientation from "expo-screen-orientation";
import { useEffect, useState } from "react";

export default function Home() {
    const [orientation, setOrientation] = useState("PORTRAIT");

    useEffect(() => {
        const subscription = ScreenOrientation.addOrientationChangeListener(evt => {
            const o = evt.orientationInfo.orientation;

            if (
                o === ScreenOrientation.Orientation.PORTRAIT_UP ||
                o === ScreenOrientation.Orientation.PORTRAIT_DOWN
            ) {
                setOrientation("PORTRAIT");
            } else {
                setOrientation("LANDSCAPE");
            }
        });

        return () => ScreenOrientation.removeOrientationChangeListener(subscription);
    }, []);

    const isPortrait = orientation === "PORTRAIT";

    return (
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: isPortrait ? "#e0f2ff" : "#ffe4ec",
            }}
        >
            <Text style={{ fontSize: 30, fontWeight: "bold" }}>
                {isPortrait ? "Portrait Mode" : "Landscape Mode"}
            </Text>

            <Text style={{ fontSize: 18, marginTop: 10, opacity: 0.7 }}>
                Rotate your device to see the view change.
            </Text>
        </View>
    );
}
