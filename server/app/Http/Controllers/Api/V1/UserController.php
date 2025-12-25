<?php

namespace App\Http\Controllers\Api\V1;

use App\Models\User;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Http\Resources\V1\UserResource;
use App\Http\Resources\V1\UserCollection;
use App\Http\Requests\V1\StoreUserRequest;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;

class UserController extends Controller
{
    /*
     * Display a listing of the resource.
     
   public function index(Request $request)
    {
        $includeTasks = $request->query('includeTasks');
    
       if($includeTasks){
            return new UserCollection(User::with('tasks')->paginate());
        }
    
        return new UserCollection(User::paginate());
    }
       */

    /**
     * Store a newly created resource in storage.
     */
    public function register(StoreUserRequest $request)
    {
        $user = User::create([
                'name' => $request->name,
                'email' => $request->email,
                'password' => Hash::make($request->password)
            ]);

        $token = $user->createToken($request->name);

        return[
            'user' => new UserResource($user),
            'token' => $token->plainTextToken,
            ];
    }


    public function login(Request $request)
    {
        $fields = $request->validate([
            'email' => 'required|email|exists:users',
            'password' => 'required',
        ]);

        $user = User::where('email', $request->email)->first();

        if(!$user || !Hash::check($request->password, $user->password))
        {
            return ['message' => 'Invalid credentials'];
        }

        $token = $user->createToken($user->name);

        return [
            'user' => new UserResource($user),
            'token' => $token->plainTextToken,
        ];
    }


    /**
     * Display the specified resource.
     */
    

    public function show(User $user , Request $request)
    {
        $includeTasks = $request->query('includeTasks');

        if($includeTasks){
            return new UserResource($user->loadMissing('tasks'));
        }

        return new UserResource($user);
    }


    public function logout(Request $request)
    {

        $request->user()->tokens()->delete();

        return ['message' => 'Logged out successfully'];
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
