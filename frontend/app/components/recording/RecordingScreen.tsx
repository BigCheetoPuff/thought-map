import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RecordingScreen() {

    type RecordingState = "untouched" | "recording" | "processing" |"stopped";
    const [recordingState, setRecordingState] = useState<RecordingState>("untouched");

    const getRecordingIconName = () => {
        switch (recordingState) {
            case "recording":
                return "stop-circle-outline";
            case "untouched":
            case "stopped":
                return "mic-outline";
            case "processing":
                return "ellipsis-horizontal-circle-outline";
        }
    }

    const handleRecordPress = () => {
        setTimeout(() => {
            if(recordingState === "recording") {
                setRecordingState("stopped");
            }
            else {
                setRecordingState("recording");
            }
        }, 2000);
    }
    
    return <SafeAreaView style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Pressable onPress={handleRecordPress} style={{}}>
            <Ionicons name={getRecordingIconName()}></Ionicons>
        </Pressable>
    </SafeAreaView>
}