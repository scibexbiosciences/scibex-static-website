import test from "node:test";
import assert from "node:assert/strict";
import { leaders } from "../lib/leadership-data.mjs";
import { normalizeProductName } from "../lib/product-name.mjs";
import { getAssistantReply } from "../lib/chatbot-replies.mjs";

test("leadership roster contains exactly the approved nine entries in order", () => {
  assert.deepEqual(
    leaders.map(({ name, role }) => [name, role]),
    [
      ["Harsh Shah", "Co Founder and CEO"],
      ["Hemant Shah", "Managing Director"],
      ["Shubham Sharma", "Co Founder and Chief Financial officer"],
      ["Harvinder Singh", "Co Founder and Operating Partner (SCIBEX BIOSCIENCES INC., USA)"],
      ["Amandeep Kaur", "Co Founder and Chief Operating Officer (SCIBEX BIOSCIENCES INC., USA)"],
      ["Dr Krisha Shah, MS, BAMS", "Chief Medical Officer"],
      ["Asha Shah", "Board of Director"],
      ["Divisha Bhayani", "Chief Human Resources Officer"],
      ["Nivedita Singha", "Chief Legal Officer"],
    ]
  );
});

test("public product names omit trademark suffixes without changing the base name", () => {
  assert.equal(normalizeProductName("HerVolt™"), "HerVolt");
  assert.equal(normalizeProductName("SugarShield TM"), "SugarShield");
  assert.equal(normalizeProductName("VigorXTM"), "VigorX");
  assert.equal(normalizeProductName("VigorX"), "VigorX");
});

test("assistant replies only with approved site information and useful internal links", () => {
  assert.equal(
    getAssistantReply("Tell me about the platform").href,
    "/quantum-intelligence"
  );
  assert.match(getAssistantReply("Does this treat a disease?").text, /medical advice/i);
  assert.equal(getAssistantReply("unknown question").href, undefined);
});
