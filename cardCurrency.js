import { StyleSheet, Text, View } from 'react-native';

export default function CardCurrency({ code, nome, valor, change }) {
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.code}>{code}</Text>
        <Text style={styles.nome}>{nome}</Text>
      </View>

      <View style={styles.right}>
        <Text style={styles.valor}>R$ {valor}</Text>
        <Text
          style={[
            styles.change,
            { color: change >= 0 ? 'green' : 'red' }
          ]}
        >
          {change}%
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10
  },
  code: {
    fontWeight: 'bold'
  },
  nome: {
    fontSize: 12,
    color: '#666'
  },
  right: {
    alignItems: 'flex-end'
  },
  valor: {
    fontWeight: 'bold',
    fontSize: 16
  },
  change: {
    fontSize: 12
  }
});