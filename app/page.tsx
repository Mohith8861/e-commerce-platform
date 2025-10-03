import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";

export default function Home() {
  return (
    <div className="p-8 space-y-4 flex flex-col gap-4">
      <div>
        {" "}
        <Button variant={"elevated"}>Button</Button>
      </div>
      <div>
        <Input placeholder="Input" className="w-full max-w-sm" />
      </div>
      <div>
        <Progress value={50} className="w-full max-w-sm" />
      </div>
      <div>
        <Textarea placeholder="Textarea" className="w-full max-w-sm" />
      </div>
    </div>
  );
}
