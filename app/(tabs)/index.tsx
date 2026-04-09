import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

// Komponen Header
const Header = (props) => (
  <View style={styles.header}>
    <Text style={styles.headerText}>Project: {props.title}</Text>
  </View>
);

export default function App() {
  const [name, setName] = useState('');
  const [count, setCount] = useState(0);
  const [bgColor, setBgColor] = useState('#000'); // 🔥 state baru

  useEffect(() => {
    console.log('App Mounted / Rendered');
  }, []);

  // 🔥 fungsi random warna
  const changeColor = () => {
    const colors = ['#000', '#1a1a2e', '#16213e', '#0f3460', '#533483'];
    const random = colors[Math.floor(Math.random() * colors.length)];
    setBgColor(random);
  };

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <Header title="Counter Interactive" />

      <TextInput
        style={styles.input}
        placeholder="Masukkan nama lo..."
        placeholderTextColor="#666"
        onChangeText={(text) => setName(text)}
      />

      <Text style={styles.result}>Halo, {name || 'Bro'}!</Text>

      {/* 🔥 COUNTER */}
      <Text style={styles.counter}>{count}</Text>

      <View style={styles.row}>
        <TouchableOpacity 
          style={styles.btn} 
          onPress={() => setCount(count + 1)}
        >
          <Text style={styles.btnText}>+</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.btn} 
          onPress={() => {
            if (count > 0) setCount(count - 1); // 🔥 validasi
          }}
        >
          <Text style={styles.btnText}>-</Text>
        </TouchableOpacity>
      </View>

      {/* 🔥 TOGGLE COLOR */}
      <TouchableOpacity style={styles.colorBtn} onPress={changeColor}>
        <Text style={styles.btnText}>Ganti Warna</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },

  header: { marginBottom: 40, borderBottomWidth: 1, borderColor: '#ffff99' },
  
  headerText: { color: '#ffff99', fontSize: 18, fontWeight: 'bold' },

  input: { backgroundColor: '#111', color: '#fff', padding: 15, borderRadius: 10, marginBottom: 20, borderWidth: 1, borderColor: '#333' },
  
  result: { color: '#fff', fontSize: 22, textAlign: 'center', marginBottom: 20 },

  counter: { color: '#ffff99', fontSize: 40, textAlign: 'center', marginBottom: 20 },

  row: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 20 },

  btn: { backgroundColor: '#ffff99', padding: 15, borderRadius: 15, alignItems: 'center', width: 80 },
  
  btnText: { color: '#000', fontWeight: 'bold', textAlign: 'center' },

  colorBtn: { backgroundColor: '#fff', padding: 15, borderRadius: 15, alignItems: 'center' }
});