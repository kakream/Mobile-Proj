import React, { useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from "react-native";

const HomeScreen = ({ navigation }) => {
  useEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, [navigation]);

  return (
    <ImageBackground
      source={require("../img/wallpaper1.png")}
      style={Styles.background}
    >

    <View style={Styles.ViewStyle}> 
        <TouchableOpacity 
          style={Styles.ButtonStyle} 
          onPress={() => navigation.navigate("Shop")} //กดแล้วไปหน้า Shop
        >
          <Text style={Styles.ButtonText}>Shop</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

const Styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center",
  },
  ViewStyle: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    width: "100%",
    height: "100%",
    paddingBottom: 50,
  },
  TitleText: {
    position: "absolute",
    top: 60, 
    left: 0,
    right: 0,
    textAlign: "center",
    fontSize: 28,
    fontWeight: "bold",
    color: "#EC2020",
  },
  ButtonStyle: {
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 40, 
    backgroundColor: "#EC2020",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5, 
  },
  ButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    textTransform: "uppercase", 
  },
});

export default HomeScreen;