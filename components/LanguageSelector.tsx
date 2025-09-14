import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Check } from 'lucide-react-native';

interface LanguageSelectorProps {
  selectedLanguage: string;
  onLanguageSelect: (language: string) => void;
}

const languages = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
];

export default function LanguageSelector({ selectedLanguage, onLanguageSelect }: LanguageSelectorProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Language</Text>
      {languages.map((language) => (
        <TouchableOpacity
          key={language.code}
          style={[
            styles.languageItem,
            selectedLanguage === language.name && styles.selectedItem
          ]}
          onPress={() => onLanguageSelect(language.name)}
        >
          <View style={styles.languageInfo}>
            <Text style={styles.languageName}>{language.name}</Text>
            <Text style={styles.nativeName}>{language.nativeName}</Text>
          </View>
          {selectedLanguage === language.name && (
            <Check size={20} color="#4A7C2A" />
          )}
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D5016',
    marginBottom: 20,
  },
  languageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  selectedItem: {
    borderColor: '#4A7C2A',
    backgroundColor: '#F0F8E8',
  },
  languageInfo: {
    flex: 1,
  },
  languageName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2D5016',
    marginBottom: 2,
  },
  nativeName: {
    fontSize: 14,
    color: '#666666',
  },
});