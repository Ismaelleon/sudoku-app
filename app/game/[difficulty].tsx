import { Pressable, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useState } from "react";

export default function Difficulty() {
    const { difficulty } = useLocalSearchParams();
    const router = useRouter();

    const [points, setPoints] = useState<number>(0);
    const [errors, setErrors] = useState<number>(0);
    const [time, setTime] = useState<number>(0);

    function calcTime() {
        const hours = Math.floor(time / 60 / 60)
            .toString()
            .padStart(2, "0");
        const minutes = Math.floor((time / 60) % 60)
            .toString()
            .padStart(2, "0");
        const seconds = Math.floor(time % 60)
            .toString()
            .padStart(2, "0");

        return `${hours}:${minutes}:${seconds}`;
    }

    useEffect(() => {
        const interval = setInterval(() => {
            setTime((prevTime) => prevTime + 1);
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <SafeAreaView>
            <View className="flex flex-row justify-between items-center px-3 py-6">
                <Pressable onPress={() => router.navigate("/")}>
                    <Ionicons name="chevron-back" size={32} />
                </Pressable>
                <Text className="text-2xl font-bold">{points}</Text>
                <Text></Text>
            </View>

            <View className="flex px-6 py-3 flex-row justify-between items-center">
                <View>
                    <Text className="text-base font-semibold">Difficulty:</Text>
                    <Text className="text-lg font-bold">{`${difficulty[0].toUpperCase()}${difficulty.slice(1)}`}</Text>
                </View>

                <View>
                    <Text className="text-base font-semibold">Errors:</Text>
                    <Text className="text-lg font-bold text-center">
                        {errors}
                    </Text>
                </View>

                <View>
                    <Text className="text-base font-semibold">Time:</Text>
                    <Text className="text-lg font-bold text-right">
                        {calcTime()}
                    </Text>
                </View>
            </View>
        </SafeAreaView>
    );
}
