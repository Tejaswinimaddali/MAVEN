import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Mic, Search, Plus } from "lucide-react";

export default function NovaChat() {
  const [search, setSearch] = useState("");
  const [history, setHistory] = useState([]);

  const handleSearch = () => {
    if (search.trim() !== "") {
      setHistory([search, ...history]);
      setSearch("");
    }
  };

  const handleVoiceSearch = () => {
    // Placeholder for voice search logic
    alert("Voice search coming soon!");
  };

  const handleNewChat = () => {
    setHistory([]);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      {/* Logo */}
      <div className="flex flex-col items-center mb-6">
        <img
          src="/nova-logo.png" // replace with uploaded logo path
          alt="Nova Logo"
          className="w-24 h-24 mb-2"
        />
        <h1 className="text-3xl font-bold text-gray-800">NOVA</h1>
      </div>

      {/* Search Bar */}
      <Card className="w-full max-w-xl shadow-md rounded-2xl">
        <CardContent className="flex items-center gap-2 p-4">
          <Input
            placeholder="Type your message..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1"
          />
          <Button variant="ghost" onClick={handleVoiceSearch}>
            <Mic className="w-5 h-5" />
          </Button>
          <Button onClick={handleSearch}>
            <Search className="w-5 h-5" />
          </Button>
        </CardContent>
      </Card>

      {/* New Chat Button */}
      <div className="mt-4">
        <Button onClick={handleNewChat} className="flex items-center gap-2">
          <Plus className="w-4 h-4" /> New Chat
        </Button>
      </div>

      {/* Search History */}
      <div className="w-full max-w-xl mt-6">
        <h2 className="text-lg font-semibold mb-2 text-gray-700">Search History</h2>
        <div className="bg-white rounded-xl shadow p-4 space-y-2">
          {history.length === 0 ? (
            <p className="text-gray-400 text-sm">No searches yet</p>
          ) : (
            history.map((item, index) => (
              <div
                key={index}
                className="p-2 rounded-md bg-gray-100 text-gray-800"
              >
                {item}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
