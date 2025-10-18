// App.js
import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Image,
  StyleSheet,
  StatusBar,
  Platform,
  Dimensions,
} from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function App() {
  
  const logoSize = Math.min(140, Math.floor(SCREEN_WIDTH * 0.25));

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={styles.safe.backgroundColor}
      />
      <View style={styles.container}>
       
        <View style={styles.header}>
          <Image
            source={require('./assets/emsi.jpeg')}
            style={[styles.logo, { width: logoSize, height: logoSize }]}
            resizeMode="contain"
          />
          <View style={styles.titleWrap}>
            <Text style={styles.schoolName}>EMSI MAARIF</Text>
          
          </View>
        </View>

  
        <View style={styles.card}>

          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarInitials}>IM</Text>
          </View>

          <View style={styles.info}>
            <Text style={styles.meta}>Nom: <Text style={styles.metaValue}>IDAR</Text></Text>
            <Text style={styles.meta}>Prenom: <Text style={styles.metaValue}>MAHA</Text></Text>
            
            <Text style={styles.meta}>Année universitaire : <Text style={styles.metaValue}>2025 / 2026</Text></Text>
           
          </View>
        </View>

      
        
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f6f7fb',
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },

  
  header: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 12,
    marginTop: 10,
    marginBottom: 24,
  },
  logo: {
    borderRadius: 8,
  },
  titleWrap: {
    flexShrink: 1,
  },
  schoolName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: 0.6,
  },
  schoolSub: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },

  /* Student card */
  card: {
    width: '100%',
    maxWidth: 520,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
   
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
   
    elevation: Platform.OS === 'android' ? 6 : 0,
  },
  avatarPlaceholder: {
    width: 96,
    height: 96,
    borderRadius: 12,
    backgroundColor: '#eef2ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarInitials: {
    fontSize: 28,
    fontWeight: '800',
    color: '#4338ca',
  },

  info: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0b1220',
    marginBottom: 6,
  },
  meta: {
    fontSize: 15,
    color: '#6b7280',
    marginBottom: 4,
  },
  metaValue: {
    fontSize: 15,
    color: '#111827',
    fontWeight: '700',
  },
  smallNote: {
    marginTop: 8,
    fontSize: 12,
    color: '#9aa0a6',
  },

  hint: {
    marginTop: 28,
    color: '#6b7280',
    fontSize: 13,
    textAlign: 'center',
  },
});
