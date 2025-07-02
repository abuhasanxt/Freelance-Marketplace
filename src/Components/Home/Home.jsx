import React from 'react';
import Carousel from '../Carousel/Carousel';
import feature from '../../../public/feature.json'
import Features from '../Featured/Features';
import user from '../../../public/user.json'
import Users from '../Users/Users';
import question from '../../../public/question.json'
import Questions from '../Questions/Questions';

const Home = () => {
    return (
        <div className='mt-10'>
            <Carousel></Carousel>
            <Features data={feature}></Features>
            <Users data={user}></Users>
            <Questions data={question}></Questions>
        </div>
    );
};

export default Home;