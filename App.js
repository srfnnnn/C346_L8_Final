import React, {useState} from 'react';
import {ScrollView, View, Text, TouchableOpacity, ToastAndroid, StyleSheet} from 'react-native';
import Question from './Questions';
import Entypo from '@expo/vector-icons/Entypo';



const QuizApp = () => {
    const [answers, setAnswers] = useState({q1: '', q2: '', q3: ''});

    const correctAnswers = {
        q1: 'Lavender',
        q2: 'Liliaceae',
        q3: 'Blue'
    };

    const handleSubmit = () => {
        let score = 0;
        Object.keys(correctAnswers).forEach((key) => {
        if (answers[key] === correctAnswers[key]) score++; //to check if the user's answer is the same as the correct answer
        });

        if (score === 3) {
            ToastAndroid.show(`Congratulations! You got ${score} correct answers!`, ToastAndroid.LONG);
        } else {
            ToastAndroid.show(`Oh no! You got ${score} correct Answers! Try again!`, ToastAndroid.LONG);
        }
    };

    return (
        <ScrollView style={styles.Body} >


            <View style={styles.HeaderContainer}>
                <Entypo name="flower" size={30} color="black" style={styles.Icon} />
                <Text style={styles.Header}>Bloom & Grace</Text>
            </View>


            <Question
                question="What flower is this?"
                poster={{uri: 'https://i.pinimg.com/736x/10/3f/ab/103fabe5406417941174197d6fb02712.jpg'}}
                options={['Daisy', 'Lavender', 'Sunflower']}
                selectedOption={answers.q1}
                onValueChange={(value) => setAnswers({ ...answers, q1: value })}
            />

            <Question
                question="What type of flower is this?"
                poster={{
                    uri: 'https://i.pinimg.com/736x/34/10/56/3410561871143ad1e7350baa441c1294.jpg',
                }}
                options={['Orchidaceae', 'Iridaceae', 'Liliaceae']}
                selectedOption={answers.q2}
                onValueChange={(value) => setAnswers({ ...answers, q2: value })}
            />

            <Question
                question="What is the rarest color for a rose?"
                poster={{
                    uri: 'https://i.pinimg.com/736x/63/56/bc/6356bc8563dfcf4a4ead6288648c66e9.jpg',
                }}
                options={['Blue', 'Purple', 'Red']}
                selectedOption={answers.q3}
                onValueChange={(value) => setAnswers({ ...answers, q3: value })}
            />

            <TouchableOpacity
                style={styles.Handle}
                onPress={handleSubmit}
            >
                <Text style={styles.Button}>
                    SUBMIT ANSWERS
                </Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    HeaderContainer: {
        backgroundColor: 'turquoise',
        flexDirection: 'row',  // Places icon and text in a horizontal row
        alignItems: 'center',  // Vertically centers the icon with the text
        justifyContent: 'center',  // Centers the entire row horizontally (optional, for header feel)
        padding: 10,
    },
    Header: {
        fontSize: 32,
        fontWeight: 'bold',
        fontStyle: 'italic',
        textAlign: 'center',
    },
    Icon: {
        marginRight: 10,
    },

    Body: {
        marginTop: 50,
        marginBottom: 50,
        padding: 10,
        backgroundColor: 'lightyellow'

    },
    Button: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black'
    },
    Handle: {
        margin: 10,
        backgroundColor: 'skyblue',
        height: 50,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    }
})




export default QuizApp;
