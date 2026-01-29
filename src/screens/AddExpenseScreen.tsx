import React, { useState } from 'react';
import { View, StyleSheet, Alert, Platform, TouchableOpacity } from 'react-native';
import { TextInput, Button, Title, useTheme, Text } from 'react-native-paper';
import { useDispatch } from 'react-redux';
import { addExpense } from '../store/expensesSlice';
import { AppDispatch } from '../store/store';
import { Expense } from '../types';
import { v4 as uuidv4 } from 'uuid';
import DateTimePicker from '@react-native-community/datetimepicker';

const AddExpenseScreen = ({ navigation }: any) => {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const dispatch = useDispatch<AppDispatch>();
  const theme = useTheme();

  const handleAddExpense = () => {
    if (!title || !amount || !category) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    const newExpense: Expense = {
      id: uuidv4(),
      title,
      amount: parseFloat(amount),
      date: date.toISOString(),
      category,
    };

    dispatch(addExpense(newExpense));
    navigation.goBack();
    setTitle('');
    setAmount('');
    setCategory('');
    setDate(new Date());
  };

  const onChangeDate = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || date;
    setShowDatePicker(Platform.OS === 'ios');
    setDate(currentDate);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Title style={styles.title}>Add New Expense</Title>
      <TextInput
        label="Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
        mode="outlined"
      />
      <TextInput
        label="Amount"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        style={styles.input}
        mode="outlined"
        left={<TextInput.Affix text="tsh" />}
      />
      <TextInput
        label="Category"
        value={category}
        onChangeText={setCategory}
        style={styles.input}
        mode="outlined"
      />
      
      <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.dateContainer}>
        <TextInput
          label="Date"
          value={date.toLocaleDateString()}
          editable={false}
          style={styles.input}
          mode="outlined"
          right={<TextInput.Icon icon="calendar" onPress={() => setShowDatePicker(true)} />}
        />
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          testID="dateTimePicker"
          value={date}
          mode="date"
          is24Hour={true}
          display="default"
          onChange={onChangeDate}
        />
      )}

      <Button mode="contained" onPress={handleAddExpense} style={styles.button}>
        Add Expense
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    marginBottom: 12,
  },
  dateContainer: {
    marginBottom: 12,
  },
  button: {
    marginTop: 20,
    paddingVertical: 6,
  },
});

export default AddExpenseScreen;
