import axios from 'axios';
import { getAuth, signOut } from "firebase/auth";
import { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import CardCurrency from './cardCurrency';

export default function CotacaoScreen({ navigation }) {

  const [moedas, setMoedas] = useState([]);
  const [lastUpdate, setLastUpdate] = useState('');

  const pegarCotacao = async () => {
    try {
      const response = await axios.get('https://economia.awesomeapi.com.br/json/all');

      setMoedas(Object.values(response.data));

      const agora = new Date();
      setLastUpdate(
        agora.toLocaleTimeString('pt-BR', {
          hour: '2-digit',
          minute: '2-digit'
        })
      );

    } catch (error) {
      alert('Erro ao buscar dados');
    }
  };

  const sair = async () => {
    try {
      const auth = getAuth();
      await signOut(auth);
      navigation.replace('Login');
    } catch (error) {
      alert('Erro ao sair');
    }
  };

  useEffect(() => {
    pegarCotacao();
  }, []);

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.title}>Conversor de Moedas</Text>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Cotação Atual</Text>
        <Text style={styles.infoSub}>
          Última atualização: {lastUpdate}
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {moedas.map((item, index) => (
          <CardCurrency
            key={index}
            code={`${item.code} / BRL`}
            nome={item.name}
            valor={item.bid ? parseFloat(item.bid).toFixed(2) : '--'}
            change={item.pctChange ? parseFloat(item.pctChange).toFixed(2) : 0}
          />
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.button} onPress={pegarCotacao}>
        <Text style={styles.buttonText}>Atualizar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutBtn} onPress={sair}>
        <Text style={styles.logoutText}>Sair</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8c8dc',
    padding: 20
  },
  title: {
    color: '#fff',
    fontSize: 26,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold'
  },
  infoBox: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 15
  },
  infoTitle: {
    textAlign: 'center',
    fontWeight: 'bold'
  },
  infoSub: {
    textAlign: 'center',
    fontSize: 12,
    color: '#555'
  },
  button: {
    backgroundColor: '#7cc6b8',
    padding: 15,
    borderRadius: 20,
    marginTop: 10,
    alignItems: 'center'
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold'
  },
  logoutBtn: {
    backgroundColor: '#e6196e',
    padding: 15,
    borderRadius: 20,
    marginTop: 10,
    alignItems: 'center'
  },
  logoutText: {
    color: '#fff',
    fontWeight: 'bold'
  }
});