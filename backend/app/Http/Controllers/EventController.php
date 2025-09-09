<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class EventController extends Controller
{
    public function index()
    {
        return view('events.index');
    }

    public function create()
    {
        return view('events.create');
    }

    public function store(Request $request)
    {
        // Simpan data event
    }

    public function show(string $id)
    {
        //
    }

    public function edit(string $id)
    {
        return view('events.edit');
    }

    public function update(Request $request, string $id)
    {
        // Update data event
    }

    public function destroy(string $id)
    {
        // Hapus event
    }
}
