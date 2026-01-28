export const addTodo = async (req, res) => {
  try {
    const { title, description, userId } = req.body;

    if (!title || !userId)
      return res.status(400).json({ message: "Title & userId required" });

    // Check if user exists
    const { data: user } = await supabase
      .from("users")
      .select("id")
      .eq("id", userId)
      .single();

    if (!user)
      return res.status(404).json({ message: "User not found" });

    const { error } = await supabase.from("todos").insert([
      { title, description, user_id: userId }
    ]);

    if (error) return res.status(500).json({ message: "Failed to create todo" });

    res.json({ message: "Todo created successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


//get
export const getMyTodos = async (req, res) => {
  try {
    const { userId } = req.params;

    // Check valid user
    const { data: user } = await supabase
      .from("users")
      .select("id")
      .eq("id", userId)
      .single();

    if (!user)
      return res.status(404).json({ message: "User not found" });

    // Fetch todos
    const { data: todos } = await supabase
      .from("todos")
      .select("*")
      .eq("user_id", userId);

    res.json(todos);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


//update
export const updateTodo = async (req, res) => {
  try {
    const { todoId } = req.params;
    const { title, description, is_completed } = req.body;

    const { data: existingTodo } = await supabase
      .from("todos")
      .select("*")
      .eq("id", todoId)
      .single();

    if (!existingTodo)
      return res.status(404).json({ message: "Todo not found" });

    const { error } = await supabase
      .from("todos")
      .update({ title, description, is_completed })
      .eq("id", todoId);

    if (error) return res.status(500).json({ message: "Update failed" });

    res.json({ message: "Todo updated successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//delete
export const deleteTodo = async (req, res) => {
  try {
    const { todoId } = req.params;

    const { data: existingTodo } = await supabase
      .from("todos")
      .select("id")
      .eq("id", todoId)
      .single();

    if (!existingTodo)
      return res.status(404).json({ message: "Todo not found" });

    await supabase.from("todos").delete().eq("id", todoId);

    res.json({ message: "Todo deleted successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};