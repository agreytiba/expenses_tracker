import React from 'react';
import { View, StyleSheet, FlatList, Alert } from 'react-native';
import { List, IconButton, Text, useTheme, Divider, Surface } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { deleteExpense } from '../store/expensesSlice';
import { formatCurrency } from '../utils/currency';

const ExpensesListScreen = () => {
  const { expenses } = useSelector((state: RootState) => state.expenses);
  const dispatch = useDispatch<AppDispatch>();
  const theme = useTheme();

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Expense',
      'Are you sure you want to delete this expense?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => dispatch(deleteExpense(id)) },
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <Divider />}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <List.Item
            title={item.title}
            description={`${new Date(item.date).toLocaleDateString()} - ${item.category}`}
            left={(props) => <List.Icon {...props} icon="cash" />}
            right={(props) => (
              <View style={styles.rightContainer}>
                <Text style={styles.amount}>{formatCurrency(item.amount)}</Text>
                <IconButton
                  icon="delete"
                  iconColor={theme.colors.error}
                  size={20}
                  onPress={() => handleDelete(item.id)}
                />
              </View>
            )}
          />
        )}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text>No expenses found.</Text>
          </View>
        )}
      />
      <Surface style={styles.footer} elevation={4}>
        <Text variant="titleMedium">Total Expenses:</Text>
        <Text variant="titleLarge" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
          {formatCurrency(totalExpenses)}
        </Text>
      </Surface>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 80, // Space for footer
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  amount: {
    fontWeight: 'bold',
    marginRight: 8,
  },
  emptyContainer: {
    padding: 20,
    alignItems: 'center',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
});

export default ExpensesListScreen;
