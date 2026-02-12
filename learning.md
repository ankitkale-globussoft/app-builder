initialise uv
install all the dependencies
create .env and specify the api key

=====================================

all the agent related code will be kept in dir. named agent
graph which we will create in langgraph will be maintained in this graph in agent folder

we can build the schema for the output useing with_structured_output(schema) provided by langchain

===

our first component wiill be planner. so planer will plan out the engineering project.

===

i had build 2 seperate files for prompt: prompts.py and for maintaining states: states.py

===
now we will be creating a graph which take state and state will contain a user prompt then we will have a node planner. then sencond node is architech and third node will be coder and then end.


==============================================

Issues i faced:- 
i was useing openai/gpt-oss-120b but this model doesnot properly support tool-calling 


===
https://console.groq.com/playground
-> generate api key form here and add it in .env like this :- 
GROQ_API_KEY=

===============================================

For read and write on the files, we are doing i in tools.py
and the generated code is stored on "generated_project" dir. 

since the agent need access to curd on files i had added this :- coder_tools = [read_file, write_file, list_files, get_current_directory] in graph.py

iam useing create_react_agent function 