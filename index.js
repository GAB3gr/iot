const {Serialport} = require('serialport');
const {ReadlineParser} = require('@serialport/parser-readline');
const mqtt = require('mqtt');

// Porta do Arduino 
const port = new Serialport({ path: '/dev/ttyUSB0', baudRate: 9600 });
const parser = port.pipe(new ReadlineParser({ delimiter: '\n' }));

// Conexão ao broker MQTT público Hive MQ
const client = mqtt.connect('mqtt://broker.hivemq.com:1883');
const topic = "senai/iotdht11";

client.on('connect', () => {
    console.log('Conectado ao broker MQTT');
});

parser.on('data', (data) => {
    try {
        const data = JSON.parse(AudioListener.trim());
        console.log("recebido", data);

        client.publish(topic, JSON.stringify(data));
        console.log("publicado no MQTT:",data);
    } catch (error) {
        console.error('Erro ao parsear:', line);
    }
});