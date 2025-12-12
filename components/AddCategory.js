import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import axios from "axios";
import { PlusIcon } from "lucide-react";
import { useState, useEffect } from "react";
 
export function AddCategory() {
  const [categories, setCategories] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const fetchCategories = async () => {
    try {
      const response = await axios.get("http://localhost:999/food-category");
      setCategories(response.data);
      console.log("amjilltei haragdlaa");
      console.log(response.data);
      return response.data;
    } catch (err) {
      console.log("aldaa for get", err);
    }
  };
 
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchCategories();
  }, []);
 
  const handleClickAddCategoryButton = async () => {
    try {
      const response = await axios.post("http://localhost:999/food-category", {
        categoryName: categoryName,
      });
      setCategoryName("");
      fetchCategories();
    } catch (err) {
      console.log("failed add category", err);
    }
  };
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex w-full flex-wrap gap-2">
        {categories?.map((item) => (
          <Badge variant="outline" key={item._id}>
            {item.categoryName}
            <Badge className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums">
              1
            </Badge>
          </Badge>
        ))}
 
        <Dialog>
          <form>
            <DialogTrigger asChild>
              <Button
                className="w-11 h-11 bg-red-600 rounded-full"
                variant="outline"
              >
                <PlusIcon className="text-white" />
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add new category</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4">
                <div className="grid gap-3">
                  <Label htmlFor="name-1">Category name</Label>
                  <Input
                    value={categoryName}
                    onChange={(e) => {
                      setCategoryName(e.target.value);
                    }}
                  />
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" onClick={handleClickAddCategoryButton}>
                    Add category
                  </Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </form>
        </Dialog>
      </div>
    </div>
  );
}
 
 