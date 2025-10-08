import type { FormEvent } from "react";

export const FormUtil = {
    resetForm: (e: FormEvent) => {
        let form = (e.target) as any;
        form.reset();
    }
}