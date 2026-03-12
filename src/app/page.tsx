import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/reui/badge";
import MyButton from "@/components/reusable/MyButton";
import MyCard from "@/components/reusable/MyCard";

export default function Home() {
  return (
    <div>
      <div className="mb-40">
        <MyButton variant="secondary" title="Whats'app"/>
        <div className="mt-5">
          <h1 className="text-5xl">Card Component</h1>

          <MyCard className="border animate__animated animate__bounceInDown" buttonTitile="Click Me" title="Product Title" desc="a;ldkfjasdjflasdfjl;kads asdlkfja sdf;asd f"/>

        </div>

      </div>
      Hello World  <Badge>Badge</Badge>
      <Button className="text-yellow-300">Click me</Button>
      <Button asChild={true} className="text-yellow-300">
        <Link href={"https://www.google.com/"}>Google</Link>
      </Button>
      <Button>
        Rasel
      </Button>
      <Button size={"xs"} variant={"ghost"}>
        Click me
      </Button>
      <div className="mt - 5">
        <Accordion
          type="single"
          collapsible
          defaultValue="shipping"
          className="max-w-lg"
        >
          <AccordionItem value="shipping">
            <AccordionTrigger>What are your shipping options?</AccordionTrigger>
            <AccordionContent>
              We offer standard (5-7 days), express (2-3 days), and overnight
              shipping. Free shipping on international orders.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="returns">
            <AccordionTrigger>What is your return policy?</AccordionTrigger>
            <AccordionContent>
              Returns accepted within 30 days. Items must be unused and in
              original packaging. Refunds processed within 5-7 business days.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="support">
            <AccordionTrigger>
              How can I contact customer support?
            </AccordionTrigger>
            <AccordionContent>
              Reach us via email, live chat, or phone. We respond within 24
              hours during business days.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
