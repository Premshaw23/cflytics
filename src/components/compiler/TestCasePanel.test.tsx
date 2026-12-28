import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TestCasePanel } from "./TestCasePanel";

describe("TestCasePanel", () => {
    it("allows running custom tests in blank compiler mode while keeping submit disabled", () => {
        const onRun = vi.fn();

        render(
            <TestCasePanel
                problemId={null}
                results={[]}
                onRun={onRun}
                onSubmit={vi.fn()}
                isRunning={false}
                onRestoreCode={vi.fn()}
            />
        );

        fireEvent.click(screen.getByRole("button", { name: "Run" }));

        expect(onRun).toHaveBeenCalledWith([{ input: "", expectedOutput: "" }]);
        expect(screen.getByRole("button", { name: "Submit" })).toBeDisabled();
    });

    it("shows execution service errors in a separate, wrapping row below the result fields", () => {
        render(
            <TestCasePanel
                problemId={null}
                results={[{
                    testCase: 1,
                    verdict: "IE",
                    input: "sample input",
                    expectedOutput: "YES",
                    actualOutput: "System Error",
                    runtime: 0,
                    memory: 0,
                    error: "Judge0 submission failed (502 Bad Gateway)",
                }]}
                onRun={vi.fn()}
                onSubmit={vi.fn()}
                isRunning={false}
                onRestoreCode={vi.fn()}
            />
        );

        const alert = screen.getByRole("alert");
        const resultFields = alert.previousElementSibling;
        expect(alert).toHaveTextContent("Judge0 submission failed (502 Bad Gateway)");
        expect(alert).toHaveClass("mt-5", "min-w-0");
        expect(alert.querySelector("span")).toHaveClass("whitespace-pre-wrap", "[overflow-wrap:anywhere]");
        expect(resultFields).toContainElement(screen.getByText("sample input"));
        expect(resultFields).toContainElement(screen.getByText("YES"));
        expect(resultFields).toContainElement(screen.getByText("System Error"));
        expect(alert.nextElementSibling).toHaveTextContent("Runtime");
        expect(alert.nextElementSibling).toHaveTextContent("Memory");
    });
});
