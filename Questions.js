import React from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';
import {Picker} from '@react-native-picker/picker';


const Question = ({question, options, poster, selectedOption, onValueChange}) => {
    return (
        <View style={styles.QuestionContainer}>
            <View style={styles.Quiz}>
                <Text style={styles.Option}>{question}</Text>
                <Image
                    source={poster}
                    style={styles.Photo}
                />
            </View>


            <Picker
                selectedOption={selectedOption}
                onValueChange={onValueChange}
                style={styles.Answer}
            >
                <Picker.Item label="Choose an answer" value="" />
                {options.map((option, index) => (
                    <Picker.Item key={index} label={option} value={option} />
                ))}
            </Picker>
        </View>
    );
};


const styles = StyleSheet.create({
    Option: {
        textAlign: 'center',
        fontSize: 22,
        fontWeight: 'bold',
        marginHorizontal: 10,
        flex: 1
    },
    Quiz: {
        alignItems: 'center',
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: 10
    },
    Photo: {
        width: '60%',
        height:200,
        borderRadius: 30,
        marginTop: 20
    },
    Answer: {
        backgroundColor: 'lightpink'
    },
    QuestionContainer: {
        marginBottom: 20
    }

});


export default Question;