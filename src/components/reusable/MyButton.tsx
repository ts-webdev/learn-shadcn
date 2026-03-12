import { Button } from "../ui/button";


type Props ={
    title: string;
    variant?: "outline" | "secondary" | "ghost"
}

const MyButton = ({title, variant}:Props) => {
    return (
        <Button variant={variant}>
            {title}
        </Button>
    );
};

export default MyButton;