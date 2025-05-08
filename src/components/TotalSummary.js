import React from "react";
import { View, Text, StyleSheet } from "react-native";

const TotalSummary = ({ total }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>ยอดรวมสินค้าที่ต้องซื้อ: ฿{total.toFixed(2)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: "#007bff",
    borderRadius: 8,
    marginTop: 10,
    alignItems: "center",
  },
  text: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default TotalSummary;
