import { Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <View className="w-full max-w-sm rounded-2xl bg-white p-6">
        <Text className="text-2xl font-bold text-success">
          NativeWind v5 is configured this work now
        </Text>
        <Text className="mt-3 text-base leading-6 text-zinc-700">
          This `brand` color comes from a CSS variable in global.css.
        </Text>
      </View>
    </View>
  );
}
