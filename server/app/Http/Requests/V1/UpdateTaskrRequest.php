<?php

namespace App\Http\Requests\V1;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateTaskrRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $method = $this->method();

        if($method == 'PUT'){
        return [
            'user_id'     => ['sometimes','required', 'exists:users,id'],
            'project_id'  => ['required', 'exists:projects,id'],
            'title'       => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:1000'],
            'priority'    => ['required', Rule::in(['low','medium','high'])],
            'status'      => ['required', Rule::in(['open','in_progress','done'])],
            'due_date'    => ['nullable', 'date'],
            ];
        }

        else{
            return[
            'user_id'     => ['sometimes','required', 'exists:users,id'],
            'project_id'  => ['sometimes','required', 'exists:projects,id'],
            'title'       => ['sometimes','required', 'string', 'max:255'],
            'description' => ['sometimes','nullable', 'string', 'max:1000'],
            'priority'    => ['sometimes','required', Rule::in(['low','medium','high'])],
            'status'      => ['sometimes','required', Rule::in(['open','in_progress','done'])],
            'due_date'    => ['sometimes','nullable', 'date'],
            ];
        }
    }
}
