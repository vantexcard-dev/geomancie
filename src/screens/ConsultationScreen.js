import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';

export default function ConsultationScreen({ navigation }) {
  const [consultationType, setConsultationType] = useState('nom');
  const [formData, setFormData] = useState({
    prenom: '',
    nom: '',
    npi: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);

  const signesFa = [
    {
      nom: 'Gbadou',
      bokonon: 'Dossou Kpodjinou',
      date: '15 Mars 1995',
      ville: 'Abomey',
      nomFa: 'Kpodjinou',
      signification: 'Force et protection divine',
      symbole: '⚡',
    },
    {
      nom: 'Yékou',
      bokonon: 'Hounnon Behanzin',
      date: '22 Juin 1988',
      ville: 'Ouidah',
      nomFa: 'Hountondji',
      signification: 'Richesse et prospérité',
      symbole: '💰',
    },
    {
      nom: 'Woli',
      bokonon: 'Sègbèya Gbèdègbé',
      date: '8 Septembre 1992',
      ville: 'Porto-Novo',
      nomFa: 'Gbaguidi',
      signification: 'Sagesse et connaissance',
      symbole: '📚',
    },
  ];

  const handleConsultation = async () => {
    if (consultationType === 'nom' && (!formData.prenom || !formData.nom)) {
      Alert.alert('Erreur', 'Veuillez remplir le prénom et le nom');
      return;
    }

    if (consultationType === 'npi' && !formData.npi) {
      Alert.alert('Erreur', 'Veuillez entrer votre numéro NPI');
      return;
    }

    setIsLoading(true);
    
    // Simulation de calcul du Fa
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * signesFa.length);
      setResult(signesFa[randomIndex]);
      setIsLoading(false);
    }, 2000);
  };

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Consultation du Fa</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {!result ? (
          <>
            <View style={styles.typeSelector}>
              <TouchableOpacity
                style={[
                  styles.typeButton,
                  consultationType === 'nom' && styles.typeButtonActive,
                ]}
                onPress={() => setConsultationType('nom')}
              >
                <Text style={[
                  styles.typeButtonText,
                  consultationType === 'nom' && styles.typeButtonTextActive,
                ]}>
                  Par Nom
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[
                  styles.typeButton,
                  consultationType === 'npi' && styles.typeButtonActive,
                ]}
                onPress={() => setConsultationType('npi')}
              >
                <Text style={[
                  styles.typeButtonText,
                  consultationType === 'npi' && styles.typeButtonTextActive,
                ]}>
                  Par NPI
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.form}>
              {consultationType === 'nom' ? (
                <>
                  <TextInput
                    style={styles.input}
                    placeholder="Prénom"
                    value={formData.prenom}
                    onChangeText={(text) => updateFormData('prenom', text)}
                  />
                  
                  <TextInput
                    style={styles.input}
                    placeholder="Nom"
                    value={formData.nom}
                    onChangeText={(text) => updateFormData('nom', text)}
                  />
                </>
              ) : (
                <TextInput
                  style={styles.input}
                  placeholder="Numéro NPI"
                  value={formData.npi}
                  onChangeText={(text) => updateFormData('npi', text)}
                  keyboardType="numeric"
                />
              )}

              <TouchableOpacity
                style={[styles.button, isLoading && styles.buttonDisabled]}
                onPress={handleConsultation}
                disabled={isLoading}
              >
                {isLoading ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <Text style={styles.buttonText}>Consulter mon Fa</Text>
                )}
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <View style={styles.resultContainer}>
            <Text style={styles.resultTitle}>Votre Signe de Fa</Text>
            
            <View style={styles.symbolContainer}>
              <Text style={styles.symbol}>{result.symbole}</Text>
            </View>

            <View style={styles.resultGrid}>
              <View style={styles.resultItem}>
                <Text style={styles.resultLabel}>Signe de Fa</Text>
                <Text style={styles.resultValue}>{result.nom}</Text>
              </View>

              <View style={styles.resultItem}>
                <Text style={styles.resultLabel}>Bokonon</Text>
                <Text style={styles.resultValue}>{result.bokonon}</Text>
              </View>

              <View style={styles.resultItem}>
                <Text style={styles.resultLabel}>Date du Fa</Text>
                <Text style={styles.resultValue}>{result.date}</Text>
              </View>

              <View style={styles.resultItem}>
                <Text style={styles.resultLabel}>Ville</Text>
                <Text style={styles.resultValue}>{result.ville}</Text>
              </View>

              <View style={styles.resultItem}>
                <Text style={styles.resultLabel}>Nom de Fa</Text>
                <Text style={styles.resultValue}>{result.nomFa}</Text>
              </View>

              <View style={styles.resultItem}>
                <Text style={styles.resultLabel}>Signification</Text>
                <Text style={styles.resultValue}>{result.signification}</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.newConsultationButton}
              onPress={() => setResult(null)}
            >
              <Text style={styles.newConsultationButtonText}>
                Nouvelle Consultation
              </Text>
            </TouchableOpacity>
          </View>
        )}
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
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  content: {
    padding: 20,
    flexGrow: 1,
  },
  typeSelector: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 10,
    marginBottom: 20,
    padding: 5,
  },
  typeButton: {
    flex: 1,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  typeButtonActive: {
    backgroundColor: '#8B4513',
  },
  typeButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  typeButtonTextActive: {
    color: 'white',
  },
  form: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
  },
  input: {
    borderWidth: 2,
    borderColor: '#D2691E',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
    backgroundColor: '#FFF8E1',
  },
  button: {
    backgroundColor: '#8B4513',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8B4513',
    textAlign: 'center',
    marginBottom: 20,
  },
  symbolContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  symbol: {
    fontSize: 80,
  },
  resultGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  resultItem: {
    width: '48%',
    backgroundColor: '#F5DEB3',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#8B4513',
  },
  resultLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 5,
  },
  resultValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  newConsultationButton: {
    backgroundColor: '#D2691E',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  newConsultationButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});