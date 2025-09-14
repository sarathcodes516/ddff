import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { ArrowLeft, Search, MessageSquare, Trash2, Calendar } from 'lucide-react-native';
import { router } from 'expo-router';

interface ChatSession {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: Date;
  messageCount: number;
  category: 'crop' | 'market' | 'weather' | 'general';
}

const mockChatHistory: ChatSession[] = [
  {
    id: '1',
    title: 'Rice Crop Disease Query',
    lastMessage: 'Thank you for the detailed care plan. I will follow your recommendations.',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    messageCount: 12,
    category: 'crop',
  },
  {
    id: '2',
    title: 'Coconut Market Prices',
    lastMessage: 'What are the current coconut prices in Thrissur market?',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    messageCount: 8,
    category: 'market',
  },
  {
    id: '3',
    title: 'Weather Forecast Discussion',
    lastMessage: 'Should I postpone harvesting due to expected rainfall?',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    messageCount: 15,
    category: 'weather',
  },
  {
    id: '4',
    title: 'Pepper Cultivation Tips',
    lastMessage: 'The organic fertilizer recommendations were very helpful.',
    timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    messageCount: 20,
    category: 'crop',
  },
  {
    id: '5',
    title: 'Irrigation Schedule Setup',
    lastMessage: 'How often should I water my vegetable garden during summer?',
    timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    messageCount: 6,
    category: 'general',
  },
];

export default function ChatHistoryScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [chatHistory, setChatHistory] = useState<ChatSession[]>(mockChatHistory);
  const [filteredHistory, setFilteredHistory] = useState<ChatSession[]>(mockChatHistory);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    const filtered = chatHistory.filter(chat =>
      chat.title.toLowerCase().includes(query.toLowerCase()) ||
      chat.lastMessage.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredHistory(filtered);
  };

  const deleteChat = (id: string) => {
    Alert.alert(
      'Delete Chat',
      'Are you sure you want to delete this conversation? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const updated = chatHistory.filter(chat => chat.id !== id);
            setChatHistory(updated);
            setFilteredHistory(updated.filter(chat =>
              chat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
            ));
          },
        },
      ]
    );
  };

  const openChat = (chatId: string) => {
    Alert.alert(
      'Open Chat',
      'This would open the selected conversation for review.',
      [{ text: 'OK' }]
    );
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 1) {
      return 'Just now';
    } else if (hours < 24) {
      return `${hours}h ago`;
    } else {
      const days = Math.floor(hours / 24);
      if (days < 7) {
        return `${days}d ago`;
      } else {
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      }
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'crop':
        return '#4A7C2A';
      case 'market':
        return '#2563EB';
      case 'weather':
        return '#7C3AED';
      default:
        return '#6B7280';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'crop':
        return 'Crop';
      case 'market':
        return 'Market';
      case 'weather':
        return 'Weather';
      default:
        return 'General';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="#2D5016" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chat History</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Search size={20} color="#666666" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search conversations..."
            value={searchQuery}
            onChangeText={handleSearch}
          />
        </View>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{chatHistory.length}</Text>
            <Text style={styles.statLabel}>Total Chats</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {chatHistory.reduce((sum, chat) => sum + chat.messageCount, 0)}
            </Text>
            <Text style={styles.statLabel}>Messages</Text>
          </View>
        </View>

        {filteredHistory.length === 0 ? (
          <View style={styles.emptyState}>
            <MessageSquare size={48} color="#CCCCCC" />
            <Text style={styles.emptyTitle}>No conversations found</Text>
            <Text style={styles.emptyText}>
              {searchQuery ? 'Try adjusting your search terms' : 'Start a conversation to see your chat history here'}
            </Text>
          </View>
        ) : (
          filteredHistory.map((chat) => (
            <TouchableOpacity
              key={chat.id}
              style={styles.chatItem}
              onPress={() => openChat(chat.id)}
            >
              <View style={styles.chatHeader}>
                <View style={styles.chatTitleContainer}>
                  <Text style={styles.chatTitle}>{chat.title}</Text>
                  <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(chat.category) + '20' }]}>
                    <Text style={[styles.categoryText, { color: getCategoryColor(chat.category) }]}>
                      {getCategoryLabel(chat.category)}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  onPress={() => deleteChat(chat.id)}
                  style={styles.deleteButton}
                >
                  <Trash2 size={16} color="#EF4444" />
                </TouchableOpacity>
              </View>
              
              <Text style={styles.lastMessage} numberOfLines={2}>
                {chat.lastMessage}
              </Text>
              
              <View style={styles.chatFooter}>
                <View style={styles.chatInfo}>
                  <Calendar size={12} color="#666666" />
                  <Text style={styles.timestamp}>{formatTimestamp(chat.timestamp)}</Text>
                  <Text style={styles.messageCount}>• {chat.messageCount} messages</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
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
  statsContainer: {
    flexDirection: 'row',
    marginVertical: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#4A7C2A',
  },
  statLabel: {
    fontSize: 12,
    color: '#666666',
    marginTop: 4,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666666',
    marginTop: 16,
  },
  emptyText: {
    fontSize: 14,
    color: '#999999',
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 40,
  },
  chatItem: {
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
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  chatTitleContainer: {
    flex: 1,
    marginRight: 12,
  },
  chatTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D5016',
    marginBottom: 4,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 10,
    fontWeight: '500',
    textTransform: 'uppercase',
  },
  deleteButton: {
    padding: 4,
  },
  lastMessage: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
    marginBottom: 12,
  },
  chatFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chatInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timestamp: {
    fontSize: 12,
    color: '#666666',
    marginLeft: 4,
  },
  messageCount: {
    fontSize: 12,
    color: '#666666',
    marginLeft: 4,
  },
});