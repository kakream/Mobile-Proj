import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const ItemCard = ({ item, togglePurchased, removeItem }) => {
  return (
    <View style={[styles.card, item.purchased && styles.purchased]}>

      <Text style={[styles.itemText, item.purchased && styles.textPurchased]}>  
        {item.name} - ฿{item.price.toFixed(2)}
      </Text>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.buyButton]}
          onPress={() => togglePurchased(item.id)} 
        >
          <Text style={styles.buttonText}>
            {item.purchased ? "ยกเลิก" : "ซื้อแล้ว"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.deleteButton]}
          onPress={() => removeItem(item.id)}  //ลบสินค้า
        >
          <Text style={styles.buttonText}>ลบ</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderRadius: 8,
    backgroundColor: "#ffffff",
    marginVertical: 5,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  purchased: {
    backgroundColor: "#d3d3d3",
  },
  itemText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  textPurchased: {
    textDecorationLine: "line-through",
    color: "#6c757d",
  },
  buttonContainer: {
    flexDirection: "row",
  },
  button: {
    padding: 8,
    borderRadius: 5,
    marginLeft: 5,
  },
  buyButton: {
    backgroundColor: "#28a745",
  },
  deleteButton: {
    backgroundColor: "#dc3545",
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
});

export default ItemCard;
