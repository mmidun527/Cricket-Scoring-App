
import { GoogleGenAI } from "@google/genai";
import { Match, BallRecord } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateBallCommentary = async (match: Match, ball: BallRecord): Promise<string> => {
  const currentInning = match.innings[match.currentInningIndex]!;
  const battingTeam = match.currentInningIndex === 0 ? match.team1 : match.team2;
  const bowlingTeam = match.currentInningIndex === 0 ? match.team2 : match.team1;
  
  const prompt = `
    Context: Cricket Match Commentary
    Match: ${match.team1.name} vs ${match.team2.name} at ${match.venue}
    Batting: ${battingTeam.name} (${currentInning.score}/${currentInning.wickets} in ${currentInning.overs}.${currentInning.balls} overs)
    Current Ball Event: 
    - Batsman: ${currentInning.batsmen.find(b => b.playerId === ball.batsmanId)?.name}
    - Bowler: ${currentInning.bowlers.find(b => b.playerId === ball.bowlerId)?.name}
    - Runs scored: ${ball.runs}
    - Wicket: ${ball.isWicket ? 'YES' : 'NO'}
    - Extra: ${ball.extraType || 'None'}

    Task: Provide a short (max 20 words), exciting, and professional cricket commentary for this specific ball. Use a TV commentator persona.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text?.trim() || "A solid delivery there.";
  } catch (error) {
    console.error("AI Commentary Error:", error);
    return "Great action on the field!";
  }
};

export const getMatchInsights = async (match: Match): Promise<string> => {
  const currentInning = match.innings[match.currentInningIndex]!;
  const target = match.currentInningIndex === 1 ? match.innings[0]!.score + 1 : null;
  
  const prompt = `
    Context: Cricket Match Insights and Analysis
    Status: ${match.status}
    Current Inning: ${match.currentInningIndex + 1}
    Target Score: ${target || 'N/A'}
    Current Score: ${currentInning.score}/${currentInning.wickets}
    Overs: ${currentInning.overs}.${currentInning.balls} / ${match.totalOvers}
    
    Task: Provide a 2-sentence analysis of the current match situation. Who has the upper hand? What is the required strategy?
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text?.trim() || "The match is delicately balanced.";
  } catch (error) {
    return "Analyzing match dynamics...";
  }
};
