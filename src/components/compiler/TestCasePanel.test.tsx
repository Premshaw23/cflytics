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
});
