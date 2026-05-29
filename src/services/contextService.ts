import type { IInputs, IOutputs } from "../types/ManifestTypes";

export class ContextService implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    updateView(_context: ComponentFramework.Context<IInputs, ComponentFramework.IEventBag>): React.ReactElement {
        throw new Error("Method not implemented.");
    }
    init(_context: ComponentFramework.Context<IInputs, ComponentFramework.IEventBag>, _notifyOutputChanged?: () => void, _state?: ComponentFramework.Dictionary, _container?: HTMLDivElement): void {
        throw new Error("Method not implemented.");
    }
    destroy(): void {
        throw new Error("Method not implemented.");
    }
    getOutputs?(): IOutputs {
        throw new Error("Method not implemented.");
    }

}