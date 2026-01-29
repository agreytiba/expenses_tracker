import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Title, Paragraph, useTheme } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { loadExpenses } from '../store/expensesSlice';
import { formatCurrency } from '../utils/currency';

const HomeScreen = () => {
  const { expenses, loading } = useSelector((state: RootState) => state.expenses);
  const dispatch = useDispatch<AppDispatch>();
  const theme = useTheme();

  useEffect(() => {
    dispatch(loadExpenses());
  }, [dispatch]);

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const recentExpenses = [...expenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Title style={styles.headerTitle}>Total Expenses</Title>
        <Text variant="displayMedium" style={{ color: '#000000', fontWeight: 'bold' }}>
          {formatCurrency(totalExpenses)}
        </Text>
      </View>

      <Title style={styles.sectionTitle}>Recent Transactions</Title>
      {recentExpenses.map((expense) => (
        <Card key={expense.id} style={styles.card}>
          <Card.Content>
            <View style={styles.cardRow}>
              <View>
                <Title>{expense.title}</Title>
                <Paragraph>{new Date(expense.date).toLocaleDateString()}</Paragraph>
              </View>
              <Text variant="titleMedium" style={{ color: theme.colors.error }}>
                -{formatCurrency(expense.amount)}
              </Text>
            </View>
          </Card.Content>
        </Card>
      ))}
      {recentExpenses.length === 0 && (
        <Text style={{ textAlign: 'center', marginTop: 20, color: theme.colors.secondary }}>
          No expenses yet. Start adding some!
        </Text>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginVertical: 20,
    padding: 20,
    borderRadius: 12,
    backgroundColor: '#f3dcd2ff', // You might want to use theme colors here
    elevation: 2,
  },
  headerTitle: {
    marginBottom: 8,
  },
  sectionTitle: {
    marginTop: 20,
    marginBottom: 10,
  },
  card: {
    marginBottom: 10,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

export default HomeScreen;
