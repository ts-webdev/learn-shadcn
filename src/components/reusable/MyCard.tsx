import React from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';

type Props = {
    title : string;
    desc: string;
    buttonTitile: string;
    className?: string
}

const MyCard = ({title, desc, buttonTitile, className}: Props) => {
    return (
        <div className={className}>
            <Card>
            <CardContent>
                <h2>{title}</h2>
                <h2 className='mb-3'>{desc}</h2>
                <Button>{buttonTitile}</Button>
            </CardContent>
            </Card>
        </div>
    );
};

export default MyCard;