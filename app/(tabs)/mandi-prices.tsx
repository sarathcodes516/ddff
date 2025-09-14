import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { ArrowLeft, Search, TrendingUp, TrendingDown } from 'lucide-react-native';
import { router } from 'expo-router';

interface PriceData {
  commodity: string;
  market: string;
  price: number;
  unit: string;
  change: number;
  trend: 'up' | 'down' | 'stable';
}

const mockPriceData: PriceData[] = [
  { commodity: 'Rice', market: 'Kochi', price: 2800, unit: 'per quintal', change: 5.2, trend: 'up' },
  { commodity: 'Coconut', market: 'Thrissur', price: 25, unit: 'per piece', change: -2.1, trend: 'down' },
  { commodity: 'Pepper', market: 'Idukki', price: 45000, unit: 'per quintal', change: 8.5, trend: 'up' },
  { commodity: 'Cardamom', market: 'Kumily', price: 120000, unit: 'per quintal', change: 3.2, trend: 'up' },
  { commodity: 'Rubber', market: 'Kottayam', price: 18500, unit: 'per quintal', change: -1.5, trend: 'down' },
  { commodity: 'Banana', market: 'Palakkad', price: 1200, unit: 'per quintal', change: 0.8, trend: 'stable' },
];

export default function MandiPricesScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState(mockPriceData);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    const filtered = mockPriceData.filter(item =>
      item.commodity.toLowerCase().includes(query.toLowerCase()) ||
      item.market.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredData(filtered);
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp size={16} color="#22C55E" />;
      case 'down':
        return <TrendingDown size={16} color="#EF4444" />;
      default:
        return <View style={styles.stableTrend} />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up':
        return '#22C55E';
      case 'down':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="#2D5016" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Live Mandi Prices</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Search size={20} color="#666666" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search commodity or market..."
            value={searchQuery}
            onChangeText={handleSearch}
          />
        </View>
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.lastUpdated}>Last updated: 2 minutes ago</Text>
        
        {filteredData.map((item, index) => (
          <View key={index} style={styles.priceCard}>
            <View style={styles.cardHeader}>
              <Text style={styles.commodity}>{item.commodity}</Text>
              <View style={styles.trendContainer}>
                {getTrendIcon(item.trend)}
                <Text style={[styles.changeText, { color: getTrendColor(item.trend) }]}>
                  {item.change > 0 ? '+' : ''}{item.change}%
                </Text>
              </View>
            </View>
            
            <Text style={styles.market}>{item.market} Market</Text>
            
            <View style={styles.priceContainer}>
              <Text style={styles.price}>₹{item.price.toLocaleString()}</Text>
              <Text style={styles.unit}>{item.unit}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D5016',
  },
  placeholder: {
    width: 40,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#333333',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  lastUpdated: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
    marginVertical: 16,
  },
  priceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  commodity: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D5016',
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  changeText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 4,
  },
  market: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 12,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  price: {
    fontSize: 24,
    fontWeight: '700',
    color: '#4A7C2A',
  },
  unit: {
    fontSize: 14,
    color: '#666666',
    marginLeft: 8,
  },
  stableTrend: {
    width: 16,
    height: 2,
    backgroundColor: '#6B7280',
    borderRadius: 1,
  },
});