import { IDataJson } from "../types/types3";

export const task3 = () => {

const COMMENTS_URL = 'https://jsonplaceholder.typicode.com/comments';

const getData = async (url: string) => {
    const data = await fetch(url);
    return data
}

getData(COMMENTS_URL)
  .then(data => {
    data.json()
      .then((dataquery: IDataJson[]) => {
        dataquery.map((elem: IDataJson) => {
            console.log(`ID: ${elem.id}, Email: ${elem.email}, name: ${elem.name}, body: ${elem.body}, postId: ${elem.postId}`);
        })
    })
  });

/**
 * ID: 1, Email: Eliseo...
 * ID: 2, Email: Jayne_Kuhic...
 * ID: 3, Email: Nikita...
 * ID: 4, Email: Lew...
 * ...
 */
};