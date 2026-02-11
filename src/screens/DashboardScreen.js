import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';
import { useAuth } from '../services/AuthContext';

export default function DashboardScreen({ navigation }) {
  const { user, hasPaid } = useAuth();

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#8B4513" />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Tableau de Bord</Text>
        <TouchableOpacity 
          style={styles.profileButton}
          onPress={() => navigation.navigate('Profile')}
        >
          <Text style={styles.profileIcon}>👤</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeTitle}>Bienvenue, {user?.name} !</Text>
          <Text style={styles.welcomeText}>
            Découvrez votre signe de Fa et son histoire profonde
          </Text>
        </View>

        {!hasPaid ? (
          <View style={styles.paymentCard}>
            <Text style={styles.paymentTitle}>Consultation du Fa</Text>
            <Text style={styles.paymentText}>
              Pour consulter votre signe de Fa, veuillez effectuer le paiement de la consultation.
            </Text>
            <View style={styles.priceContainer}>
              <Text style={styles.price}>5,000 FCFA</Text>
              <Text style={styles.priceDescription}>Consultation complète</Text>
            </View>
            <TouchableOpacity
              style={styles.paymentButton}
              onPress={() => navigation.navigate('Payment')}
            >
              <Text style={styles.paymentButtonText}>Procéder au paiement</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.consultationCard}>
            <Text style={styles.consultationTitle}>Votre Fa vous attend</Text>
            <Text style={styles.consultationText}>
              Votre paiement a été confirmé. Vous pouvez maintenant consulter votre signe de Fa.
            </Text>
            <TouchableOpacity
              style={styles.consultationButton}
              onPress={() => navigation.navigate('Consultation')}
            >
              <Text style={styles.consultationButtonText}>Consulter mon Fa</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.featuresGrid}>
          <View style={styles.featureCard}>
            <Text style={styles.featureIcon}>🔮</Text>
            <Text style={styles.featureTitle}>Signe de Fa</Text>
            <Text style={styles.featureDescription}>
              Découvrez votre signe personnel
            </Text>
          </View>

          <View style={styles.featureCard}>
            <Text style={styles.featureIcon}>📜</Text>
            <Text style={styles.featureTitle}>Histoire</Text>
            <Text style={styles.featureDescription}>
              Connaissez votre histoire profonde
            </Text>
          </View>

          <View style={styles.featureCard}>
            <Text style={styles.featureIcon}>🛡️</Text>
            <Text style={styles.featureTitle}>Protection</Text>
            <Text style={styles.featureDescription}>
              Obtenez guidance et protection
            </Text>
          </View>

          <View style={styles.featureCard}>
            <Text style={styles.featureIcon}>🌟</Text>
            <Text style={styles.featureTitle}>Destinée</Text>
            <Text style={styles.featureDescription}>
              Comprenez votre chemin de vie
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5DEB3',
  },
  header: {
    backgroundColor: '#8B4513',
    padding: 20,
    paddingTop: 60,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  profileButton: {
    padding: 5,
  },
  profileIcon: {
    fontSize: 24,
  },
  content: {
    padding: 20,
  },
  welcomeCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    borderLeftWidth: 5,
    borderLeftColor: '#8B4513',
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 5,
  },
  welcomeText: {
    fontSize: 16,
    color: '#666',
  },
  paymentCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#D2691E',
    borderStyle: 'dashed',
  },
  paymentTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 10,
  },
  paymentText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 15,
    lineHeight: 22,
  },
  priceContainer: {
    backgroundColor: '#F5DEB3',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  priceDescription: {
    fontSize: 14,
    color: '#666',
  },
  paymentButton: {
    backgroundColor: '#8B4513',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  paymentButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  consultationCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#228B22',
  },
  consultationTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#228B22',
    marginBottom: 10,
  },
  consultationText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    lineHeight: 22,
  },
  consultationButton: {
    backgroundColor: '#228B22',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  consultationButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featureCard: {
    backgroundColor: 'white',
    width: '48%',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#D2691E',
  },
  featureIcon: {
    fontSize: 30,
    marginBottom: 10,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 5,
    textAlign: 'center',
  },
  featureDescription: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
});