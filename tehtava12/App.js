import { app } from './firebaseConfig';
import { getDatabase, ref, push, onValue, remove } from "firebase/database";
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Alert, FlatList } from 'react-native';

const database = getDatabase(app);

export default function App() {

  const [product, setProduct] = useState({
    title: '',
    amount: ''
  });
  const [items, setItems]=useState([]);

  const saveItem = () => {
    if (product.amount && product.title) {
    push(ref(database, 'items/'), product);
    }
     else {
    Alert.alert('Error', 'Type product and amount first');
  }
  }

  const deleteItem = (id) => {
    remove(ref(database, 'items/', id));

  }

  useEffect(() => {
  const itemsRef = ref(database, 'items/');
  onValue(itemsRef, (snapshot) => {
    const data = snapshot.val();
    if (data) {
      setItems(Object.values(data));
    } else {
      setItems([]);
    }
  })
}, []);

  
  return (
    <View style={styles.container}>
      <TextInput style={styles.textInput} placeholder='Product'
      onChangeText={text => setProduct({...product, title: text})}
      value={product.title} 
      />
      <TextInput style={styles.textInput} placeholder='Amount'
      onChangeText={text=>setProduct({...product, amount: text})}
      value={product.amount}
      />
      <Button onPress={saveItem} title="Save" />
      <View>
        <Text>Shopping list:</Text>
        <FlatList
        data={items}
        keyExtractor={item => item.id}
      renderItem={({item}) => 
    <View style={{flex: 1, width: '100%'}}>
      <Text style={{fontSize: 18}}>{item.title}, {item.amount}</Text>
      <Text style={{ color: '#ff0000' }} onPress={() => deleteItem(item.id)}>Bought</Text>
    </View>}
    />
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginTop: 50,
  },
  textInput: {
    flex: 0,
    borderColor: '#D3D3D3',
    borderWidth: 1,
    marginBottom: 10,
    marginTop: 0,
    paddingHorizontal: 10,
    paddingVertical: 10,
    width: '70%',
  },
});
