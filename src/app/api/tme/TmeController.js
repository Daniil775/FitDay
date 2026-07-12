import { calcBmr } from "@/app/utils/calcBMR";
import dishes from "./data.json";

const BOT_TOKEN = process.env.TME_BOT;
const CHAT_ID = process.env.USER_ID;
async function sendTelegramMessage(text) {
  const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text,
    }),
  });
  return await res.json();
}

export const getDiet = (data) => {

    const { age, gender, height, weight } = data.data;

    let max_kcal = calcBmr({ age, height, weight, gender });

    console.log('Макс калорий', max_kcal);
    let picked_dishes = [];


    for (let i in dishes) {
        let dishInCategory = dishes[i];
        let dish_length = dishInCategory.length;
        let random = Math.floor(Math.random() * dish_length);

        let picked_dish = dishInCategory[random];
        if (picked_dish.kcal < max_kcal) {
            picked_dishes.push(picked_dish);
        }
    }


    let total = picked_dishes.reduce((acc,value,index,arr) => acc += value.kcal,0)

    let msg_tmp = `
    Добрый день! Ваш рацион питания готов:
    Завтрак:
    ${picked_dishes[0].dish} - ${picked_dishes[0].kcal} kcal
    Обед:
    ${picked_dishes[1].dish} - ${picked_dishes[1].kcal} kcal
    Ужин:
    ${picked_dishes[2].dish} - ${picked_dishes[2].kcal} kcal

    Общее количество: ${total} kcal
    `
    console.log(msg_tmp)

    let result = sendTelegramMessage
}
