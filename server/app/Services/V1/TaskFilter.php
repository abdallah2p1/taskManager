<?php

namespace App\Services\V1;

use Illuminate\Http\Request;
use Illuminate\Database\Eloquent\Builder;

class TaskFilter

{
    protected $request;

    public function __construct(Request $request)
    {
        $this->request = $request;
    }

    public function apply(Builder $query): Builder
    {
        
        if ($this->request->filled('status')) {
            $query->where('status', $this->request->status);
        }

       
        if ($this->request->filled('priority')) {
            $query->where('priority', $this->request->priority);
        }

        
        if ($this->request->filled('due_from')) {
            $query->whereDate('due_date', '>=', $this->request->due_from);
        }

        
        if ($this->request->filled('due_to')) {
            $query->whereDate('due_date', '<=', $this->request->due_to);
        }

        
        if ($this->request->filled('search')) {
            $search = $this->request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        return $query;
    }
}
