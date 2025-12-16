import React, { useEffect, useState } from "react";
import { createMood, deleteMood, getMood } from "./services/allAPI";

const Home = () => {
  const [MoodData, setMoodData] = useState({
    currentmood: "",
    note: "",
  });

  const [moodDetails, setMoodDetails] = useState([]);
  useEffect(() => {
    loadData();
  }, []);

  const createClick = async () => {
    try {
      const today = new Date().toISOString().split("T")[0];
      const reqBody = {
        mood: MoodData.currentmood,
        note: MoodData.note,
        date: today,
      };
      let apiResponse = await createMood(reqBody);
      console.log(apiResponse.data);
    } catch (error) {
      console.log(error);
    }
  };
  const loadData = async () => {
    const apiResponse = await getMood();
    console.log(apiResponse.data);
    setMoodDetails(apiResponse.data);
  };

  const deleteClick = async (id) => {
    await deleteMood(id);
    loadData();
  };

  return (
    <>
      <div className="bg-purple-200 text-center ">
        <h1 className="p-5 text-2xl font-bold">MOOD TRACKER</h1>
        <p className="text-bold text-pink-800 font-bold">
          How are you Feeling ?
        </p>
        <button
          onClick={createClick}
          className="bg-pink-400 rounded-2xl p-3 text-white border-3 border-amber-200 mt-3 mb-3"
        >
          Save Mood
        </button>
        <div className="bg-purple-300  p-2 border rounded-2xl w-full">
          <div>
            <input
              onChange={(e) =>
                setMoodData({ ...MoodData, currentmood: e.target.value })
              }
              placeholder="Enter Your Mood😉"
              className="bg-white text-black rounded-xl p-2 mt-3 w-full"
              type="text"
            />
          </div>
          <div>
            <input
              onChange={(e) =>
                setMoodData({ ...MoodData, note: e.target.value })
              }
              placeholder="Add a note ...."
              className="bg-white text-black rounded-xl p-2 mt-3 w-full"
              type="text"
            />
          </div>
        </div>

        <div>
          <div className="row mt-10 bg-amber-100">
            {moodDetails?.map((eachmood, index) => (
              <div className="col p-2">
                <div className="grid grid-cols-5">
                  <div>
                    <h5>{eachmood.date}</h5>
                  </div>
                  <div>
                    <h5>{eachmood.mood}</h5>
                  </div>
                  <div>
                    <h5>{eachmood.note}</h5>
                  </div>
                  <div>
                    <button className="bg-pink-500 text-white border-2 py-2 px-5 rounded-2xl border-red-500">
                      Edit
                    </button>
                  </div>
                  <div>
                    <button
                      onClick={() => deleteClick(eachmood.id)}
                      className="bg-pink-500 text-white border-2 py-2 px-5 rounded-2xl border-red-500"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
