import { FlatList, Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";

const DATA = [
    {
        id: "easy",
        title: "Easy",
    },
    {
        id: "medium",
        title: "Medium",
    },
    {
        id: "hard",
        title: "Hard",
    },
    {
        id: "expert",
        title: "Expert",
    },
    {
        id: "master",
        title: "Master",
    },
    {
        id: "extreme",
        title: "Extreme",
    },
    {
        id: "cancel",
        title: "Cancel",
    },
];

type ListItemProps = {
    title: string;
    id: string;
    setVisibility: Function;
};

const ListItem = ({ title, id, setVisibility }: ListItemProps) => {
    const router = useRouter();

    return (
        <Pressable
            className={
                id === "cancel"
                    ? "flex justify-center items-center py-3 bg-neutral-100"
                    : "flex justify-center items-center py-3 bg-neutral-100 border-b border-blue-500"
            }
            onPress={() => {
                if (id === "cancel") {
                    setVisibility(false);
                } else {
                    router.navigate(`game/${id}`);
                }
            }}
        >
            <Text
                className={
                    id === "cancel"
                        ? "text-xl text-center text-red-500 active:text-red-400 font-bold"
                        : "text-xl text-center text-blue-500 active:text-blue-400 font-bold"
                }
            >
                {title}
            </Text>
        </Pressable>
    );
};

type DifficultyModalProps = {
    visibility: boolean;
    setVisibility: Function;
};

export default function DifficultyModal({
    visibility,
    setVisibility,
}: DifficultyModalProps) {
    return (
        <Pressable
            onPress={() => setVisibility(false)}
            className={
                visibility
                    ? "absolute inset-0 w-full h-full bg-black/50 p-6 duration-250"
                    : "absolute top-full left-0 w-full h-full bg-black/0 duration-250"
            }
        >
            <View className="shadow-md bg-white mt-auto rounded-xl overflow-hidden">
                <FlatList
                    data={DATA}
                    renderItem={({ item }) => (
                        <ListItem
                            title={item.title}
                            id={item.id}
                            setVisibility={setVisibility}
                        />
                    )}
                    keyExtractor={(item) => item.id}
                />
            </View>
        </Pressable>
    );
}
