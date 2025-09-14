import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput,
  StatusBar,
  SafeAreaView,
  Dimensions,
  Modal,
  ScrollView,
  Animated
} from 'react-native';
import { 
  Menu, 
  Mic, 
  Send, 
  Image as ImageIcon, 
  Camera,
  Globe,
  X,
  TrendingUp,
  Droplets,
  Phone,
  Languages,
  MessageSquare,
  User,
  ChevronRight
} from 'lucide-react-native';
import { router } from 'expo-router';

const { width, height } = Dimensions.get('window');

interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}
export default function HomeScreen() {
  const [message, setMessage] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [buttonPosition] = useState(new Animated.Value(0)); // 0 = center, 1 = top right
  const [buttonScale] = useState(new Animated.Value(1)); // 1 = large, 0.6 = small
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [showChat, setShowChat] = useState(false);
  const [voiceIndicatorOpacity] = useState(new Animated.Value(0));

  React.useEffect(() => {
    const shouldMoveToCorner = message.trim().length > 0 || showChat;
    
    Animated.parallel([
      Animated.timing(buttonPosition, {
        toValue: shouldMoveToCorner ? 1 : 0,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(buttonScale, {
        toValue: shouldMoveToCorner ? 0.6 : 1,
        duration: 300,
        useNativeDriver: false,
      }),
    ]).start();
  }, [message, showChat]);

  React.useEffect(() => {
    const shouldShowIndicator = (message.trim().length > 0 || showChat) && isListening;
    
    if (shouldShowIndicator) {
      // Start pulsing animation
      const pulseAnimation = Animated.loop(
        Animated.sequence([
          Animated.timing(voiceIndicatorOpacity, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(voiceIndicatorOpacity, {
            toValue: 0.3,
            duration: 800,
            useNativeDriver: true,
          }),
        ])
      );
      pulseAnimation.start();
      return () => pulseAnimation.stop();
    } else {
      // Hide indicator
      Animated.timing(voiceIndicatorOpacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [message, showChat, isListening]);
  const handleVoicePress = () => {
    if (showChat) {
      // If in chat mode, go back to main page
      setShowChat(false);
      setChatMessages([]);
      setMessage('');
      setIsListening(false);
    } else {
      // If on main page, toggle voice listening
      setMessage('');
      setIsListening(!isListening);
    }
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      const userMessage: ChatMessage = {
        id: Date.now().toString(),
        text: message.trim(),
        sender: 'user',
        timestamp: new Date(),
      };
      
      setChatMessages(prev => [...prev, userMessage]);
      setShowChat(true);
      setMessage('');
      
      // Simulate AI response after 1 second
      setTimeout(() => {
        const aiMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          text: 'AI response',
          sender: 'ai',
          timestamp: new Date(),
        };
        setChatMessages(prev => [...prev, aiMessage]);
      }, 1000);
    }
  };

  const toggleMenu = () => {
    setMenuVisible(!menuVisible);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };
  const menuItems = [
    { 
      icon: TrendingUp, 
      title: 'Live Mandi Prices', 
      subtitle: 'Real-time market data',
      route: 'mandi-prices'
    },
    { 
      icon: Droplets, 
      title: 'Irrigation Reminder', 
      subtitle: 'Smart watering alerts',
      route: 'irrigation'
    },
    { 
      icon: Phone, 
      title: 'Agri Officer Contact', 
      subtitle: 'Connect with experts',
      route: 'agri-officer'
    },
    { 
      icon: Languages, 
      title: 'Language', 
      subtitle: selectedLanguage,
      route: 'language'
    },
    { 
      icon: MessageSquare, 
      title: 'Chat History', 
      subtitle: 'Previous conversations',
      route: 'chat-history'
    },
    { 
      icon: User, 
      title: 'Account', 
      subtitle: 'Profile & settings',
      route: 'account'
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />
      
      {/* Top Navigation */}
      <View style={styles.topNav}>
        <TouchableOpacity style={styles.menuButton} onPress={toggleMenu}>
          <Menu size={28} color="#2D5016" />
        </TouchableOpacity>
        <Text style={styles.title}>Krishi Mithram</Text>
        <View style={styles.topRightContainer}>
          <Animated.View 
            style={[
              styles.topRightButton,
              {
                opacity: buttonPosition,
                transform: [
                  { scale: buttonScale },
                ],
              },
            ]}
          >
            <TouchableOpacity 
              style={[
                styles.smallConversationalButton,
                isListening && styles.smallConversationalButtonActive
              ]} 
              onPress={handleVoicePress}
              activeOpacity={0.8}
            >
              <View style={styles.smallIconContainer}>
                <Globe 
                  size={16} 
                  color="#FFFFFF" 
                  style={styles.smallGlobeIcon}
                />
                <Mic 
                  size={14} 
                  color="#FFFFFF" 
                  style={styles.smallMicIcon}
                />
              </View>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </View>

      {/* Chat Messages Area */}
      {showChat && (
        <ScrollView style={styles.chatArea} contentContainerStyle={styles.chatContent}>
          {chatMessages.map((msg) => (
            <View
              key={msg.id}
              style={[
                styles.messageContainer,
                msg.sender === 'user' ? styles.userMessage : styles.aiMessage,
              ]}
            >
              <Text style={[
                styles.messageText,
                msg.sender === 'user' ? styles.userMessageText : styles.aiMessageText,
              ]}>
                {msg.text}
              </Text>
              <Text style={[
                styles.messageTimestamp,
                msg.sender === 'user' ? styles.userTimestamp : styles.aiTimestamp,
              ]}>
                {formatTime(msg.timestamp)}
              </Text>
            </View>
          ))}
        </ScrollView>
      )}
      {/* Main Content Area */}
      {!showChat && (
        <Animated.View 
          style={[
            styles.mainContent,
            {
              opacity: buttonPosition.interpolate({
                inputRange: [0, 1],
               outputRange: [1, 0],
              }),
            },
          ]}
        >
          <View style={styles.welcomeSection}>
            <Text style={styles.welcomeText}>Welcome</Text>
            <Text style={styles.subtitleText}>Your Smart Farming Assistant</Text>
          </View>

          {/* Central Conversation Button */}
          <Animated.View 
            style={[
              styles.centralButtonContainer,
              {
                opacity: buttonPosition.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1, 0],
                }),
                transform: [
                  {
                    scale: buttonPosition.interpolate({
                      inputRange: [0, 1],
                      outputRange: [1, 0.8],
                    }),
                  },
                ],
              },
            ]}
          >
            <TouchableOpacity 
              style={[
                styles.centralButton,
                isListening && styles.centralButtonActive
              ]} 
              onPress={handleVoicePress}
              activeOpacity={0.8}
            >
              <View style={styles.iconContainer}>
                <Globe 
                  size={40} 
                  color="#FFFFFF" 
                  style={styles.globeIcon}
                />
                <Mic 
                  size={32} 
                  color="#FFFFFF" 
                  style={styles.micIcon}
                />
              </View>
            </TouchableOpacity>
            
            <Text style={styles.centralButtonText}>
              {isListening ? 'Listening...' : 'Tap to speak'}
            </Text>
          </Animated.View>

        </Animated.View>
      )}

      {/* Bottom Chat Bar */}
      <View style={styles.chatBarContainer}>
        <View style={styles.chatBar}>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.textInput}
              placeholder="Type your question..."
              placeholderTextColor="#999999"
              value={message}
              onChangeText={setMessage}
              multiline
              maxLength={500}
            />
          </View>
          
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.attachButton}>
              <ImageIcon size={24} color="#4A7C2A" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.attachButton}>
              <Camera size={24} color="#4A7C2A" />
            </TouchableOpacity>
            <TouchableOpacity 
              style={[
                styles.sendButton,
                message.trim() && styles.sendButtonActive
              ]}
              onPress={handleSendMessage}
            >
              <Send size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Hamburger Menu Modal */}
      <Modal
        visible={menuVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={toggleMenu}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.menuContainer}>
            <View style={styles.menuHeader}>
              <Text style={styles.menuTitle}>Menu</Text>
              <TouchableOpacity onPress={toggleMenu} style={styles.closeButton}>
                <X size={24} color="#2D5016" />
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.menuContent}>
              {menuItems.map((item, index) => (
                <TouchableOpacity 
                  key={index} 
                  style={styles.menuItem}
                  onPress={() => {
                    router.push(`/(tabs)/${item.route}` as any);
                    setMenuVisible(false);
                  }}
                >
                  <View style={styles.menuItemLeft}>
                    <View style={styles.menuIconContainer}>
                      <item.icon size={24} color="#4A7C2A" />
                    </View>
                    <View style={styles.menuTextContainer}>
                      <Text style={styles.menuItemTitle}>{item.title}</Text>
                      <Text style={styles.menuItemSubtitle}>{item.subtitle}</Text>
                    </View>
                  </View>
                  <ChevronRight size={20} color="#CCCCCC" />
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  topNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  menuButton: {
    padding: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2D5016',
    textAlign: 'center',
  },
  topRightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  topRightButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  smallConversationalButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#4A7C2A',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#2D5016',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  smallConversationalButtonActive: {
    backgroundColor: '#2D5016',
  },
  smallIconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  smallGlobeIcon: {
    position: 'absolute',
    opacity: 0.3,
  },
  smallMicIcon: {
    zIndex: 1,
  },
  chatArea: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  chatContent: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    flexGrow: 1,
  },
  messageContainer: {
    marginVertical: 4,
    maxWidth: '80%',
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#4A7C2A',
    borderRadius: 18,
    borderBottomRightRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  aiMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderBottomLeftRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 20,
  },
  userMessageText: {
    color: '#FFFFFF',
  },
  aiMessageText: {
    color: '#333333',
  },
  messageTimestamp: {
    fontSize: 11,
    marginTop: 4,
  },
  userTimestamp: {
    color: '#FFFFFF80',
    textAlign: 'right',
  },
  aiTimestamp: {
    color: '#666666',
  },
  mainContent: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  welcomeSection: {
    alignItems: 'center',
    marginBottom: 60,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2D5016',
    marginBottom: 8,
  },
  subtitleText: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
  },
  centralButtonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  centralButton: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#4A7C2A',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#2D5016',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    marginBottom: 20,
  },
  centralButtonActive: {
    backgroundColor: '#2D5016',
    transform: [{ scale: 1.05 }],
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  globeIcon: {
    position: 'absolute',
    opacity: 0.3,
  },
  micIcon: {
    zIndex: 1,
  },
  centralButtonText: {
    fontSize: 16,
    color: '#4A7C2A',
    fontWeight: '500',
    textAlign: 'center',
    maxWidth: 200,
  },
  chatBarContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 8,
  },
  chatBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#F8F9FA',
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 8,
    minHeight: 50,
  },
  inputContainer: {
    flex: 1,
    marginRight: 12,
  },
  textInput: {
    fontSize: 16,
    color: '#333333',
    maxHeight: 100,
    paddingVertical: 8,
    textAlignVertical: 'center',
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  attachButton: {
    padding: 8,
    marginRight: 8,
  },
  sendButton: {
    backgroundColor: '#CCCCCC',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonActive: {
    backgroundColor: '#4A7C2A',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-start',
    paddingTop: 100,
  },
  menuContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    margin: 20,
    maxHeight: height * 0.7,
    minHeight: 400,
  },
  menuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  menuTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2D5016',
  },
  closeButton: {
    padding: 4,
  },
  menuContent: {
    paddingBottom: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F8F9FA',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F8E8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  menuTextContainer: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2D5016',
    marginBottom: 2,
  },
  menuItemSubtitle: {
    fontSize: 14,
    color: '#666666',
  },
});