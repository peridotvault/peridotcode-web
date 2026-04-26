"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FiBarChart2,
  FiKey,
  FiCreditCard,
  FiCpu,
  FiMenu,
  FiX,
} from "react-icons/fi";

const MENU_ITEMS = [
  { id: "usage", label: "Usage", icon: FiBarChart2 },
  { id: "api-keys", label: "API Keys", icon: FiKey },
  { id: "credits", label: "Credits", icon: FiCreditCard },
  { id: "models", label: "Models", icon: FiCpu },
];

function UsagePanel() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-white font-mono">
          Usage
        </h2>
        <p className="text-neutral-600 dark:text-neutral-400 mt-1 font-mono text-sm">
          Monitor your API usage and request statistics
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "Total Requests", value: "12,847", change: "+12%" },
          { label: "Tokens Used", value: "4.2M", change: "+8%" },
          { label: "Success Rate", value: "99.8%", change: "+0.2%" },
        ].map((stat, i) => (
          <div
            key={i}
            className="p-6 bg-white dark:bg-neutral-900/30 border border-neutral-200 dark:border-neutral-800"
          >
            <p className="text-sm text-neutral-500 dark:text-neutral-400 font-mono">
              {stat.label}
            </p>
            <p className="text-3xl font-bold text-neutral-900 dark:text-white mt-2 font-mono">
              {stat.value}
            </p>
            <p
              className="text-sm mt-1 font-mono"
              style={{ color: "var(--brand-1, #349b65)" }}
            >
              {stat.change}
            </p>
          </div>
        ))}
      </div>

      <div className="p-6 bg-white dark:bg-neutral-900/30 border border-neutral-200 dark:border-neutral-800">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white font-mono mb-4">
          Request History (Last 7 Days)
        </h3>
        <div className="space-y-3">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => {
            const width = [65, 78, 45, 90, 82, 55, 70][i];
            return (
              <div key={day} className="flex items-center gap-4">
                <span className="text-sm text-neutral-500 dark:text-neutral-400 font-mono w-10">
                  {day}
                </span>
                <div className="flex-1 bg-neutral-100 dark:bg-neutral-800 h-6">
                  <div
                    className="h-full transition-all duration-500"
                    style={{
                      width: `${width}%`,
                      backgroundColor: "var(--brand-1, #349b65)",
                    }}
                  />
                </div>
                <span className="text-sm text-neutral-600 dark:text-neutral-300 font-mono w-16 text-right">
                  {Math.floor(width * 18)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ApiKeysPanel() {
  const [keys] = useState([
    {
      name: "Production Key",
      key: "pk_live_••••••••••••••••••••4f8a",
      created: "2024-01-15",
      lastUsed: "2 hours ago",
    },
    {
      name: "Development Key",
      key: "pk_test_••••••••••••••••••••9c2b",
      created: "2024-02-20",
      lastUsed: "1 day ago",
    },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white font-mono">
            API Keys
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 mt-1 font-mono text-sm">
            Manage your API keys for authentication
          </p>
        </div>
        <button
          className="px-4 py-2 text-white text-sm font-medium font-mono hover:opacity-90 transition-opacity"
          style={{ backgroundColor: "var(--brand-1, #349b65)" }}
        >
          + Generate Key
        </button>
      </div>

      <div className="space-y-4">
        {keys.map((item, i) => (
          <div
            key={i}
            className="p-6 bg-white dark:bg-neutral-900/30 border border-neutral-200 dark:border-neutral-800"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white font-mono">
                  {item.name}
                </h3>
                <code className="text-sm text-neutral-500 dark:text-neutral-400 font-mono mt-1 block">
                  {item.key}
                </code>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 text-sm text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-500 transition-colors font-mono">
                  Copy
                </button>
                <button className="px-3 py-1.5 text-sm text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900 hover:border-red-400 dark:hover:border-red-700 transition-colors font-mono">
                  Revoke
                </button>
              </div>
            </div>
            <div className="flex gap-6 mt-4 text-sm text-neutral-500 dark:text-neutral-400 font-mono">
              <span>Created: {item.created}</span>
              <span>Last used: {item.lastUsed}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CreditsPanel() {
  const [history] = useState([
    {
      date: "2026-04-25",
      amount: "$5.00",
      status: "Completed",
      method: "Stripe",
    },
    {
      date: "2026-04-20",
      amount: "$10.00",
      status: "Completed",
      method: "Stripe",
    },
    {
      date: "2026-04-15",
      amount: "$2.50",
      status: "Completed",
      method: "PayPal",
    },
    {
      date: "2026-04-10",
      amount: "$20.00",
      status: "Completed",
      method: "Stripe",
    },
    {
      date: "2026-04-05",
      amount: "$1.00",
      status: "Completed",
      method: "Stripe",
    },
    {
      date: "2026-03-28",
      amount: "$7.50",
      status: "Completed",
      method: "PayPal",
    },
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-white font-mono">
          Credits
        </h2>
        <p className="text-neutral-600 dark:text-neutral-400 mt-1 font-mono text-sm">
          Pay as you go - Add funds to use AI models
        </p>
      </div>

      <div className="p-8 bg-white dark:bg-neutral-900/30 border border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 font-mono">
              Available Balance
            </p>
            <p className="text-5xl font-bold text-neutral-900 dark:text-white mt-2 font-mono">
              $24.50
            </p>
          </div>
          <button
            className="px-6 py-3 text-white font-medium font-mono hover:opacity-90 transition-opacity"
            style={{ backgroundColor: "var(--brand-1, #349b65)" }}
          >
            + Add Funds
          </button>
        </div>
      </div>

      <div className="p-6 bg-white dark:bg-neutral-900/30 border border-neutral-200 dark:border-neutral-800">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white font-mono mb-4">
          Transaction History
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-mono">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-800">
                <th className="text-left py-3 px-4 text-neutral-500 dark:text-neutral-400 font-medium">
                  Date
                </th>
                <th className="text-left py-3 px-4 text-neutral-500 dark:text-neutral-400 font-medium">
                  Amount
                </th>
                <th className="text-left py-3 px-4 text-neutral-500 dark:text-neutral-400 font-medium">
                  Method
                </th>
                <th className="text-left py-3 px-4 text-neutral-500 dark:text-neutral-400 font-medium">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {history.map((item, i) => (
                <tr
                  key={i}
                  className="border-b border-neutral-100 dark:border-neutral-800 last:border-0"
                >
                  <td className="py-3 px-4 text-neutral-700 dark:text-neutral-300">
                    {item.date}
                  </td>
                  <td className="py-3 px-4 text-neutral-900 dark:text-white font-medium">
                    {item.amount}
                  </td>
                  <td className="py-3 px-4 text-neutral-700 dark:text-neutral-300">
                    {item.method}
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-green-700 dark:text-green-400">
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ModelsPanel() {
  const models = [
    {
      name: "openai/gpt-5.5-pro",
      provider: "OpenAI",
      description: "Most capable OpenAI model for complex reasoning and coding",
      contextWindow: "200K tokens",
      status: "Available",
    },
    {
      name: "openai/gpt-5.5",
      provider: "OpenAI",
      description: "Fast and efficient OpenAI model for general tasks",
      contextWindow: "128K tokens",
      status: "Available",
    },
    {
      name: "deepseek/deepseek-v4-pro",
      provider: "DeepSeek",
      description: "High-performance DeepSeek model for advanced coding",
      contextWindow: "128K tokens",
      status: "Available",
    },
    {
      name: "deepseek/deepseek-v4-flash",
      provider: "DeepSeek",
      description: "Lightning-fast DeepSeek model optimized for speed",
      contextWindow: "64K tokens",
      status: "Available",
    },
    {
      name: "google/gemini-3.1-flash-tts-preview",
      provider: "Google",
      description: "Multimodal Google model with TTS capabilities",
      contextWindow: "1M tokens",
      status: "Preview",
    },
    {
      name: "anthropic/claude-sonnet-4.6",
      provider: "Anthropic",
      description: "Latest Claude Sonnet with enhanced coding abilities",
      contextWindow: "200K tokens",
      status: "Available",
    },
    {
      name: "anthropic/claude-opus-4.7",
      provider: "Anthropic",
      description: "Most powerful Claude model for complex tasks",
      contextWindow: "200K tokens",
      status: "Available",
    },
    {
      name: "anthropic/claude-opus-4.6",
      provider: "Anthropic",
      description: "High-capability Claude Opus for demanding workloads",
      contextWindow: "200K tokens",
      status: "Available",
    },
    {
      name: "anthropic/claude-sonnet-4.5",
      provider: "Anthropic",
      description: "Balanced Claude Sonnet for general-purpose tasks",
      contextWindow: "200K tokens",
      status: "Available",
    },
    {
      name: "anthropic/claude-haiku-4.5",
      provider: "Anthropic",
      description: "Fast and cost-effective Claude Haiku model",
      contextWindow: "200K tokens",
      status: "Available",
    },
    {
      name: "anthropic/claude-sonnet-4",
      provider: "Anthropic",
      description: "Previous generation Claude Sonnet",
      contextWindow: "200K tokens",
      status: "Available",
    },
    {
      name: "anthropic/claude-opus-4.5",
      provider: "Anthropic",
      description: "Previous generation Claude Opus",
      contextWindow: "200K tokens",
      status: "Available",
    },
    {
      name: "anthropic/claude-3.5-haiku",
      provider: "Anthropic",
      description: "Lightweight Claude model for quick tasks",
      contextWindow: "200K tokens",
      status: "Available",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-white font-mono">
          Models
        </h2>
        <p className="text-neutral-600 dark:text-neutral-400 mt-1 font-mono text-sm">
          Available AI models for game development
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {models.map((model, i) => (
          <div
            key={i}
            className="p-6 bg-white dark:bg-neutral-900/30 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs text-neutral-500 dark:text-neutral-400 font-mono uppercase">
                  {model.provider}
                </span>
                <h3 className="text-base font-semibold text-neutral-900 dark:text-white font-mono mt-1">
                  {model.name}
                </h3>
              </div>
              <span
                className={`px-2 py-1 text-xs font-mono ${
                  model.status === "Available"
                    ? "text-green-700 dark:text-green-400 bg-green-100 dark:bg-green-900/30"
                    : model.status === "Preview"
                      ? "text-purple-700 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30"
                      : "text-yellow-700 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/30"
                }`}
              >
                {model.status}
              </span>
            </div>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2 font-mono">
              {model.description}
            </p>
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-neutral-100 dark:border-neutral-800">
              <span className="text-sm text-neutral-500 dark:text-neutral-400 font-mono">
                Context: {model.contextWindow}
              </span>
              <button
                className="px-3 py-1.5 text-sm text-white font-mono hover:opacity-90 transition-opacity"
                style={{ backgroundColor: "var(--brand-1, #349b65)" }}
              >
                Select
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function WorkspacePage() {
  const [activeMenu, setActiveMenu] = useState("usage");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderPanel = () => {
    switch (activeMenu) {
      case "usage":
        return <UsagePanel />;
      case "api-keys":
        return <ApiKeysPanel />;
      case "credits":
        return <CreditsPanel />;
      case "models":
        return <ModelsPanel />;
      default:
        return <UsagePanel />;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-[#0a0a0a]">
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex gap-8">
          {/* Sidebar */}
          <motion.aside
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className={`fixed md:sticky top-24 h-[calc(100vh-6rem)] w-64 md:w-56 flex-shrink-0 z-50 md:z-auto bg-white dark:bg-neutral-900 md:bg-transparent md:dark:bg-transparent border-r md:border-r-0 border-neutral-200 dark:border-neutral-800 p-6 md:p-0 transition-transform duration-300 ${
              mobileMenuOpen
                ? "translate-x-0"
                : "-translate-x-full md:translate-x-0"
            }`}
          >
            <nav className="space-y-1">
              {MENU_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeMenu === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveMenu(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-mono transition-all duration-200 ${
                      isActive
                        ? "bg-white dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white"
                        : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900/30"
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 ${
                        isActive
                          ? "text-neutral-900 dark:text-white"
                          : "text-neutral-500 dark:text-neutral-400"
                      }`}
                    />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </motion.aside>

          {/* Main Content */}
          <motion.main
            key={activeMenu}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex-1 min-w-0"
          >
            {renderPanel()}
          </motion.main>
        </div>
      </div>
    </div>
  );
}
