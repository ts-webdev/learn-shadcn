import React from 'react';
import { Button } from '../ui/button';

const Navbar = () => {
    return (
        <nav>
            <Button variant={"ghost"}>Login</Button>
            <Button variant={"ghost"}>Register</Button>
        </nav>
    );
};

export default Navbar;