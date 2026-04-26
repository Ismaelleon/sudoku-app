import { Pressable, Text, View } from "react-native";

// Import components
import DifficultyModal from "./components/DifficultyModal";
import { useState } from "react";

export default function Index() {
    const [modalVisibility, setModalVisibility] = useState<boolean>(false);

    return (
        <View className="flex flex-col w-full h-full justify-center items-center gap-10">
            <Text className="text-5xl font-bold">Sudoku</Text>
            <Pressable
                className="shadow-md py-3 w-full max-w-xs bg-neutral-100 rounded-full flex justify-center items-center"
                onPress={() => setModalVisibility(true)}
            >
                <Text className="text-lg font-bold text-blue-500 active:text-blue-400">
                    New Game
                </Text>
            </Pressable>
            <DifficultyModal
                visibility={modalVisibility}
                setVisibility={setModalVisibility}
            />
        </View>
    );
}
