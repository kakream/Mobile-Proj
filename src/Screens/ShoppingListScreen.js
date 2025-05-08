import React, { useState, useEffect } from "react";
import { View, Text, TextInput, FlatList, StyleSheet, TouchableOpacity, Image, ImageBackground, Modal, Button, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, useFocusEffect } from '@react-navigation/native';

const ShoppingListScreen = () => {
  const navigation = useNavigation();
  const [items, setItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editItemData, setEditItemData] = useState({ id: null, name: "", price: "" });

  useEffect(() => {
    navigation.setOptions({ headerShown: false });
    loadItems();
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      loadItems();
    }, [])
  );

  const loadItems = async () => {
    try {
      const storedItems = await AsyncStorage.getItem("shoppingList");
      if (storedItems) {
        setItems(JSON.parse(storedItems));
      }
    } catch (error) {
      console.error("Failed to load items", error);
    }
  };

  const saveEditedItem = async () => {
    if (parseFloat(editItemData.price) <= 0) {
      Alert.alert("Error", "ราคาต้องเป็นค่าบวกเท่านั้น");
      return;
    }
  
    try {
      const updatedItems = items.map(item =>
        item.id === editItemData.id ? { ...item, name: editItemData.name, 
        price: parseFloat(editItemData.price) } : item
      );
     
      setItems(updatedItems);
      await AsyncStorage.setItem("shoppingList", JSON.stringify(updatedItems));
     
      setEditModalVisible(false);
    } catch (error) {
      console.error("Failed to save edited item", error);
    }
  };
  
  // เปิด  MOdal ให้แก้ไขชื่อและราคา
  const openEditModal = (item) => {
    setEditItemData({ id: item.id, name: item.name, price: item.price.toString() });
    setEditModalVisible(true);
  };

  
  const clearAll = async () => {
    Alert.alert(
      "ยืนยันการลบ",
      "คุณแน่ใจหรือว่าต้องการลบรายการทั้งหมด?",
      [
        { text: "ยกเลิก", style: "cancel" },
        { text: "ยืนยัน", 
          onPress: async () => {
            try {
              await AsyncStorage.removeItem("shoppingList"); // ลบข้อมูลทั้งหมดจาก AsyncStorage
              setItems([]);  // อัพเดต state
            } catch (error) {
              console.error("Failed to clear items", error);
            }
          }
        }
      ]
    );
  };
  
  const deleteItem = async (id) => {
    try {
      const updatedItems = items.filter((item) => item.id !== id); // กรองเอารายการที่ไม่ถูกลบ
      setItems(updatedItems); // อัปเดต state
      await AsyncStorage.setItem("shoppingList", JSON.stringify(updatedItems)); // บันทึกลง AsyncStorage
    } catch (error) {
      console.error("Failed to delete item", error);
    }
  };

  const togglePurchaseStatus = async (id) => {
    try {
      const updatedItems = items.map((item) =>
        item.id === id ? { ...item, purchased: !item.purchased } : item
      );
      setItems(updatedItems);
      await AsyncStorage.setItem("shoppingList", JSON.stringify(updatedItems));
    } catch (error) {
      console.error("Failed to update purchase status", error);
    }
  };

  // คำนวณยอดรวมสินค้าที่ต้องซื้อ
  const totalUnpurchasedPrice = items.reduce((sum, item) => sum + item.price, 0);

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const editItem = async (id) => {
    const itemToEdit = items.find((item) => item.id === id);
    if (!itemToEdit) return;

    Alert.prompt(
      "แก้ไขสินค้า",
      "กรอกชื่อและราคาสินค้าใหม่ (เช่น ข้าวสาร, 100)",
      [
        { text: "ยกเลิก", style: "cancel" },
        {
          text: "บันทึก",
          onPress: async (text) => {
            const [newName, newPrice] = text.split(",").map((val) => val.trim());
            const updatedItems = items.map((item) =>
              item.id === id ? { ...item, name: newName, price: parseFloat(newPrice) || item.price } : item
            );

            setItems(updatedItems);
            await AsyncStorage.setItem("shoppingList", JSON.stringify(updatedItems));
          },
        },
      ],
      "plain-text",
      `${itemToEdit.name}, ${itemToEdit.price}`
    );
  };

  return (
    <ImageBackground source={require("../img/Playground.png")} style={styles.container}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="ค้นหาสินค้า"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <TouchableOpacity
          style={styles.goButton}
          onPress={() => navigation.navigate("AddItemScreen")}
        >
          <Text style={styles.goButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      {/* Footer moved up */}
      <View style={styles.footerContainer}>
        <View style={styles.footerLeft}>
          <Text style={styles.totalSummary}>ยอดรวมสินค้าที่ต้องซื้อ</Text>
          <Text style={styles.totalAmount}>฿{totalUnpurchasedPrice.toFixed(2)}</Text>
        </View>
        <TouchableOpacity 
          style={styles.clearButton} onPress={clearAll}>
          <Text style={styles.clearButtonText}>Clear All</Text>
        </TouchableOpacity>
      </View>

      {/* รายการสินค้า */}
        <FlatList
          data={filteredItems}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={[styles.itemCard, item.purchased && styles.purchasedItem]}>
              <View style={styles.itemDetails}>
                {item.image && (
                  <Image source={{ uri: item.image }} style={styles.itemImage} />
                )}
                <View>
                  <Text style={[styles.itemName, item.purchased && styles.strikethrough]}> 
                    {item.name}
                  </Text>
                  <Text style={[styles.itemPrice, item.purchased && styles.strikethrough]}>
                    ฿{item.price.toFixed(2)}
                  </Text>
                  <Text style={[styles.itemStatus, item.purchased && styles.strikethrough]}>
                    {item.purchased ? "✅ ซื้อแล้ว" : "❌ ยังไม่ได้ซื้อ"}
                  </Text>
                </View>
              </View>

      <View style={styles.buttonGroup}>
        <TouchableOpacity
          style={[styles.purchaseButton, { top: 10, right: 10 }]}
          onPress={() => togglePurchaseStatus(item.id)}
        >
          <Text style={styles.purchaseButtonText}>
            {item.purchased ? "ยกเลิก" : "ซื้อ"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.deleteButton, { top: 1, left: 1, borderRadius: 50, width: 40, height: 20, alignItems: 'center', justifyContent: 'center' }]} // วงกลมและตำแหน่ง
          onPress={() => deleteItem(item.id)}
        >
          <Text style={styles.deleteButtonText}>ลบ</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.editButton, { bottom: 10, right: 10 }]} onPress={() => openEditModal(item)}>
          <Text style={styles.editButtonText}>แก้ไข</Text>
        </TouchableOpacity>
      </View>
    </View>
  )}
/>


      <Modal visible={editModalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>แก้ไขสินค้า</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="ชื่อสินค้า"
              value={editItemData.name}
              onChangeText={(text) => setEditItemData({ ...editItemData, name: text })}
            />
            <TextInput
              style={styles.modalInput}
              placeholder="ราคา"
              keyboardType="numeric"
              value={editItemData.price}
              onChangeText={(text) => setEditItemData({ ...editItemData, price: text })}
            />
            <View style={styles.modalButtons}>
              <Button title="ยกเลิก" onPress={() => setEditModalVisible(false)} />
              <Button title="บันทึก" onPress={saveEditedItem} />
            </View>
          </View>
        </View>
      </Modal>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: "#f8f9fa",
    paddingTop: 80,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 5,
    paddingLeft: 10,
    backgroundColor: "#fff",
  },
  goButton: {
    backgroundColor: "#28a745",
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 5,
    marginLeft: 10,
  },
  goButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 20,
  },
  footerContainer: {
    backgroundColor: "#ffb6c1",
    padding: 15,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  footerLeft: {
    flexDirection: "column",
  },
  totalSummary: {
    fontSize: 14,
    fontWeight: "bold",
    color: "white",
  },
  totalAmount: {
    fontSize: 19,
    fontWeight: "bold",
    color: "white",
  },
  clearButton: {
    backgroundColor: "#dc3545",
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  clearButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  deleteButton: {
    backgroundColor: "#dc3545",
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  deleteButtonText: {
    color: "#fff",
    fontWeight: "bold",
    position: 'absolute', 
    color: 'white',
  },
  itemCard: {
    backgroundColor: "#dcdcdc",
    padding: 7,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    flexDirection: "row", 
    alignItems: "center",
    justifyContent: "space-between",
  },
  itemName: {
    marginTop:15,
    fontSize: 18,
    fontWeight: "bold",
  },
  itemPrice: {
    fontSize: 15,
    color: "#007bff",
  },
  itemStatus: {
    fontSize: 12,
    fontWeight: "bold",
    marginTop: 3,
    color: "#555",
  },
  itemDetails: {
    flexDirection: "row",
    alignItems: "center"
  },
  itemImage: {
    marginTop:20,
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 10,
  },  
  buttonGroup: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  purchaseButton: {
    backgroundColor: "#28a745",
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
    alignSelf: "flex-end",
    position: 'absolute',
    minWidth: 70,
    alignItems: 'center',
    justifyContent: 'center',
  },
  purchaseButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  purchasedItem: {
    opacity: 0.5,
  },
  editButton: {
    backgroundColor: "#ffc107",
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
    alignSelf: "flex-end",
    position: 'absolute',
    minWidth: 70,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    width: "80%",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  modalInput: {
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});

export default ShoppingListScreen;
