// Registers shared DOM matchers and encoding APIs needed by tests in jsdom.
import "@testing-library/jest-dom";
import { TextDecoder, TextEncoder } from "util";

// Make the Node encoding APIs available to browser-like tests that expect them globally.
Object.assign(global, { TextDecoder, TextEncoder });
